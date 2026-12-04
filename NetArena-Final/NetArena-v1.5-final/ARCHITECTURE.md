# Architecture
Canvas and vanilla JS client generates fixed 50 ms inputs, predicts movement, sends batches via same-origin POST /api/game, reconciles acknowledged sequences and interpolates remote players. Node server validates movement time budget, collision, session token, fire cooldown and bounded historical hit rewind. Local store is in memory; production uses Upstash REST GET and atomic Lua compare-and-set with retries. HTTP polling is a competition-scale tradeoff, not a dedicated tick server. Client timestamps are bounded, not trusted as proof of latency.

The Node entry point and package.json live at the project root, alongside public/ and api/.

## Multiplayer troubleshooting update
Added a same-origin second-player invitation with prefilled room and name. Room sessions now expire after 120 seconds of inactivity to tolerate background-window timer throttling; server still enforces movement budgets.

## Deployment checkpoint
Deployment uses the public output directory, api/game.js server function and Redis CAS storage. Vercel refuses local-memory fallback.

## Backend v1.2 checkpoint
Backend v1.2 adds Redis PING health, fail-closed partial/missing production credentials, CAS retry jitter, idempotent already-acknowledged input retransmissions and validated session identifiers. Separate server processes were tested against a mock Redis REST server; real Upstash is unverified.


## Participant verification checkpoint
The participant confirmed local Node server startup and all nine tests; production Redis architecture still awaits real-service verification.

## Data synchronization checkpoint
Local room state is process memory; Redis room state expires after 30 minutes without updates. Browser sessions are held in memory, not restored after refresh.


## Recorded multiplayer verification
Recorded two browser tabs share one room and scoreboard. Local process storage is temporary; refresh/restart persistence remains separate.


## v1.3 checkpoint
v1.3 retains the identical v1.2 game engine, server, API, Redis and security configuration. Responsive HTML/CSS presentation only.


## v1.4 room-join regression checkpoint
Latest participant recording shows both clients at 1/6 players. Host room 8AC7B1DC matches the invite URL; invited player actual room is not visible. Accidental creation via the invite lobby is possible but not proven. Invitations now automatically join the exact room; room creation is blocked when a code is supplied. Room identity is visible near both scoreboards and included in sync responses. 12/12 automated tests pass, including three new simulated-DOM frontend tests using real server dispatch. Actual browser automation was blocked by the environment; participant must retest both windows. Live Redis/Vercel remains unverified.


## Final handoff checkpoint
Participant confirms v1.4 multiplayer connection works. Preserve this release; no additional features planned. Final v1.4 combat, score synchronization and prediction-toggle smoke test remain. Teammate handles GitHub/Vercel and secret Redis environment variables. Real Redis and two-device deployed multiplayer are not yet verified. Submit repository and deployment URLs only after the live check.


## Evaluation rubric checkpoint
Proposed evaluator-facing UI: emphasize live latency, pending inputs, reconciliation, historical rewind and rejected inputs using existing authoritative telemetry. No new backend dependency proposed.


## v1.5 final candidate
v1.5 presentation-only upgrade: guest lobby, CSS arena preview, Canvas visual layer, HUD and recent RTT trend from actual response measurements. API, authoritative engine, movement geometry, network transport, storage and deployment config byte-identical to working v1.4. No login or external assets.
