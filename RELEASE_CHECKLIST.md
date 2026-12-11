# Release qualification — MindMatch RC.3

## Manual two-device checks

- Open the same version on two phones, preferably iOS Safari and Android Chrome, using different networks.
- Create a room, invite the partner and confirm the configured candy and color counts match.
- Lock both boards; verify only the correct player can submit a move.
- Test duplicate colors, missing colors, and a first-position winning guess.
- Confirm neither phone displays opponent progress before the result.
- Rematch and verify alternating starting player; complete a best-of-three series.
- Temporarily interrupt a connection; verify recovery if the original channel survives, otherwise a clear error.
- Install from each supported browser, revisit offline after caching, and practice against AI.
- Verify theme persistence, readable controls at narrow widths, audio settings and manual update behavior.

## Security and privacy boundaries

Room links are bearer invitations, not authenticated identities. Share only with the intended partner. WebRTC transport encrypts data in transit, but the game is peer-trusting and cannot prevent a modified client from lying about its board or result. The public signaling service and CDN are external dependencies. No TURN relay or server-side recovery is configured. Avoid claiming production-grade anti-cheat or guaranteed connectivity. No secret board is transmitted by the intended protocol. No-referrer policy reduces accidental invitation URL disclosure through HTTP referrers.

## Release gate

All automated checks must pass on the release commit; Pages deployment must succeed; manual device checks must be recorded. Do not label the candidate stable until these gates are met.
