# Tic Tac Toe (TIC_TAC_TOE_GAME)

A small, responsive Tic Tac Toe web game built with plain HTML, CSS and JavaScript. Play locally in your browser — two players on the same machine.

## Quick start

1. Open the project folder `TIC_TAC_TOE_GAME`.
2. Open `index.html` in your browser (double-click or use the command below from the project directory in PowerShell):

```powershell
ii .\index.html
```

3. Click any empty cell to place a mark. Players alternate turns. Use the Restart button to reset the board.

## Files

- `index.html` — page layout and game container.
- `style.css` — styling; modern, responsive layout and visual feedback.
- `script.js` — game logic: board state, win/tie detection, result display and restart.
- `p1.png`, `p2.png` (optional) — image assets for players if you want graphical markers. If images are missing, the game falls back to displaying text (X / O).

## Features

- Two-player local gameplay.
- Win detection and highlighting of winning cells.
- Tie detection and clear result messages.
- Restart button to reset the board.
- Responsive layout for smaller screens.

## Controls & rules

- Player 1 (X) goes first.
- Click any empty cell to place your marker.
- First player to make 3 in a row (horizontal, vertical, diagonal) wins.
- If all 9 cells are filled with no winner — the game is a tie.

## Customization

- Change markers: put your own images named `p1.png` and `p2.png` into the project root and they will be used as player markers.
- To force text markers instead of images, you can edit `script.js` where `renderCell` creates the marker and replace the image logic with simple text nodes `'X'` and `'O'`.
- Colors and spacing are set in `style.css`.

## Troubleshooting

- If clicking doesn't place a mark, make sure JavaScript is enabled in your browser and `script.js` is correctly referenced at the bottom of `index.html`.
- If images don't show, ensure `p1.png` and `p2.png` are located in the same folder as `index.html` and named exactly (case-sensitive on some systems). The game will automatically show `X`/`O` text if images fail to load.

## Next enhancements (ideas)

- Add a score counter (with localStorage) to keep track of total wins.
- Single-player mode (AI) with easy/medium/hard difficulty.
- Keyboard accessibility and ARIA improvements for screen readers.
- Add small animations/sounds for a more playful experience.


