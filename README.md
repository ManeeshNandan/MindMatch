# MindMatch

**Ten candies. Two minds. One winner.**

A mobile-first hidden-information color duel. Challenge a friend in a private online room from separate devices, or practice against an AI opponent.

[**Play MindMatch**](https://maneeshnandan.github.io/MindMatch/) · [Build status](https://github.com/ManeeshNandan/MindMatch/actions) · [Release checklist](RELEASE_CHECKLIST.md)

## Game modes

| Mode | Description |
| --- | --- |
| Private online duel | Invite a partner on another phone or network |
| Solo practice | Four blind AI strategies |
| Local duel | Pass and play on one device |
| Match series | Unlimited rounds, best of three or best of five |

## How to play

1. Create a private room and share its invitation link.
2. Both players secretly arrange their candies and lock their boards.
3. Take turns choosing one color. The last matching candy and all candies after it are removed from the opponent's board. A missing color changes nothing.
4. You see only your own remaining candies, never the opponent's removal count or hit/miss result.
5. The first player to empty the opponent's board wins.

Example: red, yellow, red, orange → guess red → red, yellow remain. Guess red again on a later turn to win.

## Electric Edition

Neon yellow `#F5FF00` and cobalt blue `#0864E8` are the default appearance. Choose Midnight Arcade under Settings → Appearance. Your preference stays on your device.

## Screenshots

The regression workflow captures actual Chromium screenshots of the home screen, room configuration, solo setup, gameplay and Midnight theme. Download the **mindmatch-screenshots** artifact from a successful [Actions run](https://github.com/ManeeshNandan/MindMatch/actions). No mockup is presented as a verified screenshot.

## Installation

Open the live game in your mobile browser. Use Install app or Add to Home Screen if supported. AI and local play are designed to work offline after the first successful cache installation; online rooms need internet access.

## Run locally

```sh
python3 -m http.server 8765
```

Open http://localhost:8765.

```sh
node tests/ai.test.cjs
node tests/regression.test.cjs
node tests/online.test.cjs
```

Browser qualification uses Playwright 1.51.1, Chromium and WebKit. See the regression workflow for setup.

## Architecture and privacy

Static HTML, CSS and JavaScript; GitHub Pages hosting; PeerJS 1.5.5 and WebRTC data channels. Each device holds its own secret board. The protocol sends guesses, readiness, acknowledgments and final outcomes, not board contents or elimination counts. Room links are bearer invitations, not authenticated identities. The protocol trusts peers and is not cheat-proof. No TURN relay or server-side session recovery is configured; permanently closed channels and reloads end the session. External signaling and CDN availability affect online play.

## Release status

**v1.0.0-rc.7** — RC.5 Chromium/WebKit and Node tests passed; RC.6 Node checks passed and Pages deployed. Offline qualification and physical two-phone testing remain pending. See [change history](CHANGELOG.md) and [release checklist](RELEASE_CHECKLIST.md).
