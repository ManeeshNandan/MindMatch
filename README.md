<div align="center">

<img src="docs/electric-banner.svg" alt="MindMatch — Electric Edition" width="100%">

[![Play now](https://img.shields.io/badge/PLAY_NOW-0864E8?style=for-the-badge&logo=gamepad&logoColor=F5FF00)](https://maneeshnandan.github.io/MindMatch/)
[![Regression checks](https://github.com/ManeeshNandan/MindMatch/actions/workflows/regression.yml/badge.svg)](https://github.com/ManeeshNandan/MindMatch/actions/workflows/regression.yml)
![Version](https://img.shields.io/badge/version-1.0.0-103E92)

**A private color duel. Read the pattern. Trust your instinct. Outsmart your partner.**

[Play online](https://maneeshnandan.github.io/MindMatch/) · [How to play](#the-rules) · [Screenshots](#inside-mindmatch) · [Install](#install-on-your-phone) · [Development](#run-locally)

</div>

## Why MindMatch?

A mobile-first strategy game where neither player knows the other's arrangement, remaining candy count or guess success. Play with a friend on another phone, even from another location, or sharpen your strategy against a blind AI opponent.

| **Private duel** | **Solo practice** | **Local duel** |
| :--- | :--- | :--- |
| Invite a partner via a private room link. | Four difficulty presets; no opponent board inspection. | Pass and play on one device. |
| **Custom rooms** | **Match series** | **Two appearances** |
| 5, 10, 15 or 20 candies; 4, 6, 8 or 10 colors. | Unlimited rounds, best of three or best of five. | Electric Yellow and Cobalt Blue, or Midnight Arcade. |

## Inside MindMatch

Actual mobile viewport captures from the running application, generated in Chromium. The latest verified gallery is published to this repository by the successful regression workflow.

<div align="center">
<table>
<tr>
<td align="center"><img src="docs/screenshots/01-home.png" width="250" alt="Electric Edition home screen"><br><b>01 · Home</b></td>
<td align="center"><img src="docs/screenshots/02-room-settings.png" width="250" alt="Private room settings"><br><b>02 · Private rooms</b></td>
<td align="center"><img src="docs/screenshots/03-secret-setup.png" width="250" alt="Secret candy arrangement"><br><b>03 · Secret setup</b></td>
</tr>
<tr>
<td align="center"><img src="docs/screenshots/04-gameplay.png" width="250" alt="Electric gameplay arena"><br><b>04 · Your turn</b></td>
<td align="center"><img src="docs/screenshots/05-midnight.png" width="250" alt="Midnight Arcade gameplay"><br><b>05 · Midnight Arcade</b></td>
<td align="center"><img src="icon.svg" width="150" alt="MindMatch app icon"><br><b>Installable web app</b></td>
</tr>
</table>
</div>

If the gallery is being refreshed, download the **mindmatch-screenshots** artifact from [GitHub Actions](https://github.com/ManeeshNandan/MindMatch/actions). [Previous verified RC.7 captures](https://github.com/ManeeshNandan/MindMatch/actions/runs/48855435109).

## The rules

1. Create a room, share its private link and independently arrange your candies.
2. Lock your board. Take turns guessing any available color.
3. Remove the opponent's **last matching candy and everything after it**. A missing color changes nothing.
4. Your opponent's arrangement and progress stay hidden. The first player to empty the opposing board wins.

<img src="docs/how-to-play.svg" width="100%" alt="Illustrated example of the last matching candy elimination rule">

Unlimited repeats are allowed. Even a board made entirely of one color is valid.

## Install on your phone

- **iPhone:** open in Safari → Share → Add to Home Screen.
- **Android:** open in a compatible browser → Install app or Add to Home Screen.
- **Desktop:** use a compatible browser's installation option when available.

After successful initial caching, AI and local gameplay can work offline. Online rooms require internet access. App updates are offered with confirmation so you can avoid interrupting a live match.

## Behind the game

```mermaid
flowchart LR
    A[Player A device] <-->|WebRTC data channel| B[Player B device]
    A -. signaling .-> S[PeerJS service]
    B -. signaling .-> S
```

Static HTML, CSS and JavaScript; GitHub Pages; PeerJS 1.5.5; WebRTC; Service Worker and Web Audio. Each peer holds its own secret board. The protocol sends readiness, guesses, acknowledgments and outcomes, not secret board contents or elimination counts.

Room invitations are bearer links, not authenticated identities. The peer-trusting design is not cheat-proof. External signaling and CDN availability affect connectivity. There is no TURN relay or server-side recovery, and a permanently closed connection or page refresh ends the match.

## Run locally

```sh
git clone https://github.com/ManeeshNandan/MindMatch.git
cd MindMatch
python3 -m http.server 8765
```

Open http://localhost:8765 in your browser.

```sh
node tests/ai.test.cjs
node tests/regression.test.cjs
node tests/online.test.cjs
```

The CI workflow also runs Chromium and WebKit mobile smoke tests, offline Chromium gameplay and screenshot capture.

## Release status

**v1.0.0 — Electric Edition.** RC.8 automated Node, browser and offline tests passed; Pages deployment and screenshot publication succeeded. The project owner confirmed physical gameplay works. The v1.0.0 release workflow requires successful automated checks and Pages deployment before creating the release. Physical installed PWA and exhaustive cross-network recovery testing remain unverified.

[Changelog](CHANGELOG.md) · [Release checklist](RELEASE_CHECKLIST.md) · [Report an issue](https://github.com/ManeeshNandan/MindMatch/issues)

<div align="center">

**Ten candies. Two minds. One winner.**

[Start a duel ↗](https://maneeshnandan.github.io/MindMatch/)

</div>
