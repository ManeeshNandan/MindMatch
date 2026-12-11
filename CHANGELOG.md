# MindMatch

A hidden-information, two-player color strategy game.

[Play on GitHub Pages](https://maneeshnandan.github.io/MindMatch/)

## Online private rooms (v0.8.0)

1. Open the game and select **Play online · Private room**.
2. Create a private room and share the invitation link with your partner.
3. Your partner opens the link on their own device.
4. Both players arrange the configured number of candies and lock their boards.
5. The room creator takes the first turn of the first round; subsequent rounds alternate the starting player. Both players can accept an online rematch in the same room.

Players can use separate devices and networks. Keep the invitation private.

## Rules

- Arrange ten candies from ten colors; duplicates are unrestricted.
- Alternate guesses. Remove the last matching candy and all candies after it. No match means no change.
- Players see only their own remaining candies. No guess outcome or opponent count is displayed.
- First to empty the opponent's board wins.

## Technology and limitations

Static HTML, CSS and JavaScript, hosted on GitHub Pages. Online play uses PeerJS 1.5.5 via jsDelivr and the default public PeerJS signaling service, with WebRTC data channels. No dedicated application backend is required for this prototype. Availability depends on the external services and network conditions. Restrictive networks may need a TURN relay, which is not configured. Each peer stores its own board; opponents do not receive board contents or elimination counts. The protocol is trust-based, not cheat-proof. Refreshing or closing the page ends the session. Transient ICE interruptions may recover while the existing data channel remains open; closed or failed channels require a new room. Two-device testing is pending.

Local pass-and-play and four AI difficulty presets remain available. Local privacy is visual only; developer tools can inspect state.

## Candy Arcade — v0.4.0

Responsive arcade theme, numbered candy slots, compact online arena, session score display, and private own-board elimination animations with reduced-motion support. The opponent receives no elimination count or guess-success feedback. A connection timeout also applies when the host is accepting a partner.

## v0.5.0 — Feedback

Local Web Audio cues for online turns, selections, connection, own candy losses and match results; optional device vibration; reduced-motion-aware victory confetti. Settings persist locally. Audio may require a user gesture, and vibration is not supported on every browser (including many iOS browsers). No sound or haptic event communicates opponent progress. Actual device testing is pending.

## v0.6.0 — Connection resilience

Pause the match during transient ICE disconnections, preserve the local board and turn state in memory, resume on transport recovery, and retry PeerJS signaling connections. A 45-second recovery window and 30-second move acknowledgment timeout prevent indefinite waiting. Full closed-channel reconnection, page-refresh recovery and TURN relay support are not implemented. Two-device network interruption testing is pending.

## v0.7.0 — Blind AI opponents

Choose Easy, Normal, Hard or Expert in solo practice. The strategy module receives no player arrangement, removal count or hit/miss feedback. Difficulty presets vary defensive structure and blind guessing schedule; relative difficulty is not guaranteed against every player strategy. Run `node tests/ai.test.cjs` for strategy checks. Online protocol unchanged.

## v0.8.0 — Custom private rooms

Host selects 5, 10, 15 or 20 candies, 4, 6, 8 or 10 available colors (first N colors of the standard palette), and unlimited rounds, best of three or best of five. The configuration handshake validates the rules before setup. Both devices must use v0.8.0 or later with compatible protocol. Local and AI modes retain ten candies and ten colors. Turn timers are deferred because network pause and clock synchronization need additional validation. Two-device testing remains pending.

## v0.9.0 — Progressive web app

Install from a compatible browser or add to the home screen. The service worker caches the local app shell and AI assets after a successful first online visit. Offline AI and local play are supported by design; online rooms still require internet and the external PeerJS service. Updates are offered without deliberately reloading an active match; accepting an update reloads the page. SVG icons are supplied; exact installability and icon appearance vary by browser. Actual offline and installation testing remains pending.

## v0.9.1 — Electric Edition

Default neon yellow (#F5FF00) and cobalt blue (#0864E8) visual theme, deeper blue for text contrast, redesigned home screen with online play first, compact arena and room controls. Switch to Midnight Arcade in Settings; preference is stored locally. Original candy colors and multiplayer protocol are unchanged. Apply the PWA update when no match is active.

## v1.0.0-rc.1 — Release candidate

Preserve completed results after a partner disconnects, block unavailable rematches, reset stale color selection, tolerate duplicate ready messages and avoid an unnecessary PWA update prompt on first activation. Automated Node regression checks cover JavaScript syntax, elimination invariants, AI strategy contracts and asset existence. Real two-phone, install and network recovery checks remain required before stable release.

Run `node tests/ai.test.cjs` and `node tests/regression.test.cjs`.

## v1.0.0-rc.2

Simulated two-peer protocol regression coverage for alternating turns, repeated-color elimination, missing colors, pause guards, result synchronization, rematches, stale messages and privacy of transmitted messages. Closed connections are cleaned up, completed scores retained, and late acknowledgments ignored. Run `node tests/online.test.cjs`. This is a VM simulation, not real WebRTC testing.

## v1.0.0-rc.3

Mobile safe-area and form readability improvements, stricter message validation, terminal move sequence alignment, result recovery cleanup, and no-referrer policy. Expanded simulated protocol tests and a manual release qualification checklist in `RELEASE_CHECKLIST.md`. Peer-trusting architecture remains unchanged.

## v1.0.0-rc.4

Correct the simulated DOM error-path fixture identified by RC.3 CI and assert the visible error text. Add Chromium and WebKit mobile viewport smoke tests for AI gameplay, theme switching, layout overflow and page exceptions. Browser tests deliberately block the external CDN and do not verify real WebRTC or PWA installation. Add `.nojekyll` for static Pages hosting; this does not guarantee resolution of the prior GitHub deployment-stage error. Physical device qualification remains pending.

## v1.0.0-rc.5

RC.4 core, AI and simulated online regression tests passed and Pages deployed successfully. Browser CI failed before running tests because Playwright 1.51.1 does not support the Ubuntu 26.04 runner. Pin CI to Ubuntu 24.04 and wait for the local HTTP server before launching browser checks. Browser and physical device qualification remain pending.

## v1.0.0-rc.6

Add an offline browser qualification test that installs the service worker, waits for control, disconnects the browser network, reloads the cached application and completes an AI move. Cache names are scoped to the application path; legacy MindMatch caches are cleaned during activation. RC.5 Pages deployment succeeded. Offline, browser and real-device qualification must pass before a stable release.

## v1.0.0-rc.7

README reorganized and genuine browser screenshot capture added to CI. No gameplay changes.

## v1.0.0-rc.8

Creative Electric Edition README, SVG banner and illustrated rules. Capture screenshots with the service worker enabled and publish verified PNG captures to the repository from trusted main-branch CI. RC.7 regression and browser jobs passed. No gameplay changes.

## v1.0.0 — Electric Edition

First stable gameplay release preparation; no gameplay logic changes from RC.8. RC.8 automated tests, Pages and gallery succeeded; owner confirmed physical gameplay. Release tagging is gated by successful v1.0.0 automated checks and deployment. Physical installed PWA and exhaustive network recovery are not separately verified.
