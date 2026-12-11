# MindMatch v1.0.0 — Electric Edition

The first stable gameplay release of MindMatch, a private two-player candy strategy game.

## Highlights

- Private online rooms for two separate devices.
- Hidden candy arrangements, unlimited color repetition and alternating blind guesses.
- Custom room sizes and color palettes, unlimited rounds or best-of-three/five series.
- Four AI difficulty presets and optional local pass-and-play.
- Electric Yellow / Cobalt Blue appearance and Midnight Arcade alternative.
- Sound, optional haptics, connection-pause handling and installable web app support.
- Cached offline AI gameplay and explicit update confirmation.

## Qualification

RC.8 core, AI, simulated multiplayer, Chromium/WebKit and offline Chromium checks passed. RC.8 GitHub Pages deployment and screenshot publication succeeded. The owner reported that physical multiplayer testing works. This does not establish exhaustive coverage of all device, network or install scenarios.

## Known limitations

Online matches require the external PeerJS signaling service and network connectivity. Restrictive networks may need a TURN relay, which is not configured. Closed connections or reloads end a session. Peer-to-peer play is trust-based, not cheat-proof. Physical installed PWA compatibility and comprehensive network interruption testing have not been separately confirmed.

Play: https://maneeshnandan.github.io/MindMatch/
