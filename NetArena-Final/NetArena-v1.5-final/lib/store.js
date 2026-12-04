const rooms=new Map();
const url=process.env.UPSTASH_REDIS_REST_URL, token=process.env.UPSTASH_REDIS_REST_TOKEN;
export const mode=url&&token?'redis':'memory';
export async function health(){if(mode==='redis'){const pong=await redis(['PING']);if(pong!=='PONG')throw Object.assign(Error('Redis health check failed'),{status:503});}else if(process.env.VERCEL||url||token)throw Object.assign(Error('Configure both Redis environment variables'),{status:503});return {ok:true,storage:mode};}
const CAS="local old=redis.call('GET',KEYS[1]); if (not old and ARGV[1]=='') or old==ARGV[1] then redis.call('SET',KEYS[1],ARGV[2],'EX',1800); return 1 else return 0 end";
async function redis(cmd){const res=await fetch(url,{method:'POST',headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json'},body:JSON.stringify(cmd),signal:AbortSignal.timeout(4500)});if(!res.ok)throw Error('Storage unavailable');const data=await res.json();if(data.error)throw Error('Storage unavailable');return data.result;}
export async function transact(code,fn){if(mode==='memory'){
 if(process.env.VERCEL||url||token)throw Object.assign(Error('Configure Redis environment variables'),{status:503});
 const now=Date.now();for(const [k,v] of rooms)if(v.expires<now)rooms.delete(k);const raw=rooms.get(code)?.raw;const {state,result}=fn(raw?JSON.parse(raw):null);if(state){if(!raw&&rooms.size>=500)throw Object.assign(Error('Room capacity reached'),{status:503});rooms.set(code,{raw:JSON.stringify(state),expires:now+1800000});}return result;
 }
 const key=`netarena:v1:${code}`;for(let i=0;i<12;i++){const raw=await redis(['GET',key]);const {state,result}=fn(raw?JSON.parse(raw):null);if(!state)return result;const ok=await redis(['EVAL',CAS,1,key,raw??'',JSON.stringify(state)]);if(Number(ok)===1)return result;await new Promise(r=>setTimeout(r,5+Math.floor(Math.random()*15)+i*4));}throw Object.assign(Error('Room busy; retry'),{status:503});
}
