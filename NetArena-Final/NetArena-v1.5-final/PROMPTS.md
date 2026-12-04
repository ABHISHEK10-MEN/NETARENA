# Agent prompt
Read AGENTS.md, memory.toml and requirements. Preserve eight features. Fix verified functional issues before UI polish. Never commit secrets. Update all project documentation and memory after each phase. Do not claim unverified deployment.

Troubleshoot ENOENT by checking the extracted project root before changing code or dependencies.

## Multiplayer troubleshooting update
Regression focus: open second player, join the exact shared room, verify both scoreboards and movement, then test hit validation and latency.

## Deployment checkpoint
Deployment task: preserve v1.1 source, configure server-only environment variables and verify two independent players on the same deployed URL.

## Backend v1.2 checkpoint
Use v1.2 as the source of truth. Run npm test before changes; hand complete root to deployment teammate. Do not paste tokens into chat, logs or source.


## Participant verification checkpoint
Use v1.2 as baseline; do not repeat installation or folder troubleshooting unless a new error occurs.

## Data synchronization checkpoint
Investigate live state sync versus session persistence separately. Ask for room code match and player count, then reproduce any reported position/health/score divergence.


## Recorded multiplayer verification
Preserve tested multiplayer logic. For final polish retain room join, diagnostics and latency controls; do not claim untested persistence.


## v1.3 checkpoint
For final handoff, preserve verified backend and test all controls in the v1.3 browser; configure Redis only via server environment.


## v1.4 room-join regression checkpoint
Latest participant recording shows both clients at 1/6 players. Host room 8AC7B1DC matches the invite URL; invited player actual room is not visible. Accidental creation via the invite lobby is possible but not proven. Invitations now automatically join the exact room; room creation is blocked when a code is supplied. Room identity is visible near both scoreboards and included in sync responses. 12/12 automated tests pass, including three new simulated-DOM frontend tests using real server dispatch. Actual browser automation was blocked by the environment; participant must retest both windows. Live Redis/Vercel remains unverified.


## Final handoff checkpoint
Participant confirms v1.4 multiplayer connection works. Preserve this release; no additional features planned. Final v1.4 combat, score synchronization and prediction-toggle smoke test remain. Teammate handles GitHub/Vercel and secret Redis environment variables. Real Redis and two-device deployed multiplayer are not yet verified. Submit repository and deployment URLs only after the live check.


## Evaluation rubric checkpoint
For any optional UI pass: retain v1.4 room joining and backend unchanged; improve readable HUD, health bars, scoreboard and actual networking telemetry; no fabricated statistics or additional game modes.


## v1.5 final candidate
Final release brief: authentic game UI, quick guest play, preserve tested v1.4 room flow and server. Expose real measurements only. Evaluator can use two browser sessions or npm test; do not assume AI has multi-tab capability.
