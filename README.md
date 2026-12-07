# FeuerWasserPflanzen

A small browser game built with plain HTML, CSS, and JavaScript, with no frameworks, no build step, no dependencies.

It is a Pokémon-flavoured take on rock-paper-scissors: instead of rock, paper, and scissors you pick one of three elemental types: **Feuer** (Fire 🔥), **Wasser** (Water 💧), or **Pflanze** (Plant 🌿), and battle the computer, which picks at random.

> **Note:** the user interface is in German. This README is in English; the labels you see in the game (`Spielstand` = score, `Neues Spiel` = new game, `Du hast gewonnen!` = you won) are not.

---

## Rules

Each type beats exactly one other type and loses to the remaining one:

| Your pick | Beats | Loses to |
|---|---|---|
| 🔥 Feuer (Fire) | 🌿 Pflanze (Plant) | 💧 Wasser (Water) |
| 💧 Wasser (Water) | 🔥 Feuer (Fire) | 🌿 Pflanze (Plant) |
| 🌿 Pflanze (Plant) | 💧 Wasser (Water) | 🔥 Feuer (Fire) |

Identical picks are a draw (`Unentschieden!`) and leave the score unchanged.

## How to play

1. Click one of the three type buttons.
2. The game reveals your pick and the computer's pick, then announces the round result:
   - **Du hast gewonnen! 🎉**: you won the round; your score goes up by one.
   - **Computer hat gewonnen!**: the computer won the round; its score goes up by one.
   - **Unentschieden!**: a draw; neither score changes.
3. Keep clicking to play more rounds. Both scores accumulate across rounds.
4. **Neues Spiel** ("New game") clears the displayed picks and the result message and resets **both scores back to 0**.

## Running it

No install, no server, no tooling required. Clone the repository and open the entry file:

```bash
git clone https://github.com/wilfriedfogue/FeuerWasserPflanzen.git
cd FeuerWasserPflanzen
```

Then open `index.html` in any modern browser. Double-click it, or:

```bash
# Windows
start index.html

# macOS
open index.html
```

If you prefer to serve it over HTTP (for example to use live reload), any static server works:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Project structure

```
FeuerWasserPflanzen/
├── index.html   # Markup: title, choice buttons, result area, scoreboard, new-game button
├── index.css    # Styling: gradient background, centred card, per-type button colours, result animation
├── index.js     # Game logic: computer pick, winner resolution, score tracking, DOM updates
└── README.md
```

### `index.html`

Defines the single screen. The three choice buttons carry a `data-choice` attribute (`feuer`, `wasser`, `pflanze`) that the script reads to know what was clicked, and that the stylesheet uses to colour each button. The elements the script writes into are identified by id: `playerchoice`, `computerchoice`, `winner`, `playerScore`, `computerScore`, and `newGame`.

### `index.css`

A diagonal red/blue/green gradient background with a translucent white card holding the game. Each type button gets its own border and hover colour matching its element. The result heading is coloured by outcome (green for a win, red for a loss, orange for a draw) and plays a short `pop` scale-and-fade-in animation each round.

### `index.js`

The whole game in a handful of small functions:

| Function | Responsibility |
|---|---|
| `computerChoice()` | Returns a random element from the `pokemon` array. |
| `getWinner(playerPick, computerPick)` | Returns `1` if the player wins, `0` on a draw, `-1` if the computer wins. Uses the `schlaegt` ("beats") lookup table. |
| `play(playerPick)` | Round orchestration: draw the computer's pick, show both picks, resolve the winner, update state. |
| `showChoices(playerPick, computerPick)` | Writes both picks into the DOM using the `anzeigeNamen` (display-name) map, so the emoji labels stay in one place. |
| `showResult(text, cssClass)` | Writes the result text and applies the outcome class. Clears the class and reads `offsetWidth` first to force a reflow, which restarts the CSS animation on repeated identical outcomes. |
| `updateGameState(winner)` | Picks the result message and class, and increments the winning side's score. |
| `newRound()` | Clears the picks, result, and outcome class, and resets both scores to `0`. |

Two data structures drive everything, so adding or rebalancing types means editing them rather than the logic:

```js
const pokemon = ["feuer", "wasser", "pflanze"];

const schlaegt = {
  feuer: "pflanze",   // fire beats plant
  wasser: "feuer",    // water beats fire
  pflanze: "wasser"   // plant beats water
};
```

Scores are read back out of the DOM (`Number(playerScoreEl.textContent) + 1`) rather than held in separate variables, so the displayed text is the single source of truth.

## Extending the game

A few natural next steps:

- **Add a type.** Push its key onto `pokemon`, add an entry to `anzeigeNamen` and to `schlaegt`, add a matching button in `index.html`, and optionally a colour rule in `index.css`. For the game to stay fair, each type should beat exactly one other and lose to exactly one.
- **Separate "new round" from "reset scores".** `newRound()` currently does both; splitting it gives you a clear-the-board button and a reset-the-match button.
- **Play to a target score.** Check the scores in `updateGameState()` and declare a match winner at, say, five points.
- **Persist the score.** Write both values to `localStorage` and restore them on load.
- **Translate the UI.** All user-facing strings live in `anzeigeNamen`, the `showResult()` calls in `index.js`, and the static text in `index.html`.

## Browser support

Works in any browser that supports `const`, arrow functions, template-free string concatenation, `dataset`, `document.querySelectorAll`, CSS custom gradients, and CSS animations: in practice, every current version of Chrome, Firefox, Edge, and Safari. Nothing is transpiled or polyfilled.
