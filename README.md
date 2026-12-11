# MindMatch

A hidden-information, two-player color strategy game.

[Play on GitHub Pages](https://maneeshnandan.github.io/MindMatch/)

## Online private rooms (v0.2.0)

1. Open the game and select **Play online · Private room**.
2. Create a private room and share the invitation link with your partner.
3. Your partner opens the link on their own device.
4. Both players arrange ten candies and lock their boards.
5. The room creator takes the first turn.

Players can use separate devices and networks. Keep the invitation private.

## Rules

- Arrange ten candies from ten colors; duplicates are unrestricted.
- Alternate guesses. Remove the last matching candy and all candies after it. No match means no change.
- Players see only their own remaining candies. No guess outcome or opponent count is displayed.
- First to empty the opponent's board wins.

## Technology and limitations

Static HTML, CSS and JavaScript, hosted on GitHub Pages. Online play uses PeerJS 1.5.5 via jsDelivr and the default public PeerJS signaling service, with WebRTC data channels. No dedicated application backend is required for this prototype. Availability depends on the external services and network conditions. Restrictive networks may need a TURN relay, which is not configured. Each peer stores its own board; opponents do not receive board contents or elimination counts. The protocol is trust-based, not cheat-proof. Refreshing or disconnecting ends the session; reconnection and online rematches are not implemented. Two-device testing is pending.

Local pass-and-play and random-guess AI remain available. Local privacy is visual only; developer tools can inspect state.
