export const WIDTH=960, HEIGHT=540, RADIUS=15, STEP=50, SPEED=210, DAMAGE=25, COOLDOWN=350, MAX_REWIND=250;
export const WALLS=[{x:450,y:85,w:60,h:140},{x:450,y:315,w:60,h:140},{x:230,y:235,w:105,h:70},{x:625,y:235,w:105,h:70}];
export const SPAWNS=[[80,110],[880,430],[80,430],[880,110],[375,70],[585,470]];
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function blocked(x,y){return WALLS.some(w=>{const dx=x-clamp(x,w.x,w.x+w.w),dy=y-clamp(y,w.y,w.y+w.h);return dx*dx+dy*dy<RADIUS*RADIUS;});}
export function move(p,input){let dx=input.x,dy=input.y;const n=Math.hypot(dx,dy);if(n>1){dx/=n;dy/=n;}let x=clamp(p.x+dx*SPEED*STEP/1000,RADIUS,WIDTH-RADIUS),y=clamp(p.y+dy*SPEED*STEP/1000,RADIUS,HEIGHT-RADIUS);if(blocked(x,p.y))x=p.x;if(blocked(x,y))y=p.y;return {x,y};}
export function rayBox(x,y,dx,dy,w){let lo=0,hi=Infinity;for(const [p,d,min,max] of [[x,dx,w.x,w.x+w.w],[y,dy,w.y,w.y+w.h]]){if(Math.abs(d)<1e-9){if(p<min||p>max)return Infinity;continue;}let a=(min-p)/d,b=(max-p)/d;if(a>b)[a,b]=[b,a];lo=Math.max(lo,a);hi=Math.min(hi,b);if(lo>hi)return Infinity;}return lo;}
export function rayCircle(x,y,dx,dy,p){const ox=p.x-x,oy=p.y-y,along=ox*dx+oy*dy,perp=ox*ox+oy*oy-along*along;if(perp>RADIUS*RADIUS||along<0)return Infinity;return Math.max(0,along-Math.sqrt(Math.max(0,RADIUS*RADIUS-perp)));}
export function replay(base,pending){return pending.reduce((p,i)=>move(p,i),{x:base.x,y:base.y});}
