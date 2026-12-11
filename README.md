# MindMatch
A hidden-information, two-player color strategy game.

Open `index.html` in a browser. No build step or dependencies. For GitHub Pages, publish the repository root.

## Rules
- Arrange ten candies from ten colors; duplicates are unrestricted.
- Alternate guesses. Remove the last matching candy and all candies after it. No match means no change.
- Players see only their own remaining candies. No guess outcome or opponent count is displayed.
- First to empty the opponent's board wins.

## v0.1.0
Local pass-and-play with privacy handoffs, random setup, undo, AI opponent (uniform random guesses), and rematches. Online multiplayer is not implemented. Local privacy is visual only; browser developer tools can inspect state. No persistence.