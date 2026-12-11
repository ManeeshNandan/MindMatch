# MindMatch

A hidden-information, two-player color strategy game.

[Play on GitHub Pages](https://maneeshnandan.github.io/MindMatch/)

## Online private rooms (v0.5.0)

1. Open the game and select **Play online · Private room**.
2. Create a private room and share the invitation link with your partner.
3. Your partner opens the link on their own device.
4. Both players arrange ten candies and lock their boards.
5. The room creator takes the first turn of the first round; subsequent rounds alternate the starting player. Both players can accept an online rematch in the same room.

Players can use separate devices and networks. Keep the invitation private.

## Rules

- Arrange ten candies from ten colors; duplicates are unrestricted.
- Alternate guesses. Remove the last matching candy and all candies after it. No match means no change.
- Players see only their own remaining candies. No guess outcome or opponent count is displayed.
- First to empty the opponent's board wins.

## Technology and limitations

Static HTML, CSS and JavaScript, hosted on GitHub Pages. Online play uses PeerJS 1.5.5 via jsDelivr and the default public PeerJS signaling service, with WebRTC data channels. No dedicated application backend is required for this prototype. Availability depends on the external services and network conditions. Restrictive networks may need a TURN relay, which is not configured. Each peer stores its own board; opponents do not receive board contents or elimination counts. The protocol is trust-based, not cheat-proof. Refreshing or disconnecting ends the session; automatic reconnection is not implemented. Two-device testing is pending.

Local pass-and-play and random-guess AI remain available. Local privacy is visual only; developer tools can inspect state.

## Candy Arcade — v0.4.0

Responsive arcade theme, numbered candy slots, compact online arena, session score display, and private own-board elimination animations with reduced-motion support. The opponent receives no elimination count or guess-success feedback. A connection timeout also applies when the host is accepting a partner.

## v0.5.0 — Feedback

Local Web Audio cues for online turns, selections, connection, own candy losses and match results; optional device vibration; reduced-motion-aware victory confetti. Settings persist locally. Audio may require a user gesture, and vibration is not supported on every browser (including many iOS browsers). No sound or haptic event communicates opponent progress. Actual device testing is pending.
