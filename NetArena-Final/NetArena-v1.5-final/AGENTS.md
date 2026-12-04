# Agent rules
One site, 60-minute event, functionality before UI. No unnecessary installs. Read memory.toml and all project MD files before changes. Maintain all relevant documents after each phase. Never mark untested work verified. Never expose credentials; only public/ may be served statically. Server owns movement, health, damage, time and identity. Keep eight features, no scope creep. Run npm test after changes; verify public deployment separately.

Current handoff: implementation and four local automated tests complete; browser and deployed Redis verification pending. Preserve functionality before further UI polish.

For local launch, verify package.json is present in the terminal working directory before npm start; no installation needed.

## Multiplayer troubleshooting update
Multiplayer is a release gate: verify two live clients in one room before UI polish. Do not claim full browser verification until both players appear and can interact.

## Deployment checkpoint
Deployment phase: do not change gameplay or claim success until two independent devices pass the live room test. Never commit Redis credentials.

## Backend v1.2 checkpoint
Backend v1.2: teammate owns GitHub/Vercel. Maintain eight features; no new dependencies; run all nine tests and do not claim live verification until two browser clients pass.


## Participant verification checkpoint
Participant verified v1.2 on Windows; continue with interactive two-player acceptance before UI polish.

## Data synchronization checkpoint
Treat participant-reported cross-player data loss as an open issue. Distinguish live synchronization from refresh/restart persistence; do not mark browser multiplayer verified.


## Recorded multiplayer verification
Treat recorded local multiplayer as observed; do not claim production verification. Preserve functional code until regression testing is complete.


## v1.3 checkpoint
Preserve verified game logic; v1.3 only changes presentation and version. Live deployment is not yet verified.


## v1.4 room-join regression checkpoint
Latest participant recording shows both clients at 1/6 players. Host room 8AC7B1DC matches the invite URL; invited player actual room is not visible. Accidental creation via the invite lobby is possible but not proven. Invitations now automatically join the exact room; room creation is blocked when a code is supplied. Room identity is visible near both scoreboards and included in sync responses. 12/12 automated tests pass, including three new simulated-DOM frontend tests using real server dispatch. Actual browser automation was blocked by the environment; participant must retest both windows. Live Redis/Vercel remains unverified.


## Final handoff checkpoint
Participant confirms v1.4 multiplayer connection works. Preserve this release; no additional features planned. Final v1.4 combat, score synchronization and prediction-toggle smoke test remain. Teammate handles GitHub/Vercel and secret Redis environment variables. Real Redis and two-device deployed multiplayer are not yet verified. Submit repository and deployment URLs only after the live check.


## Evaluation rubric checkpoint
Freeze verified v1.4 gameplay and invite workflow. Any UI changes must preserve DOM IDs, event handlers, API contract, and all 12 regression tests. Do not claim production verification until tested.


## v1.5 final candidate
Current final candidate v1.5: no login; preserve all eight features, backend, automatic invite and validation. Evaluation rubric 15/60/10/10/5. Run 13 tests and actual two-window smoke test before deployment. No new dependencies.
