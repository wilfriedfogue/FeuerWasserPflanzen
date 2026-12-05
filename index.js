
const pokemon = ["feuer", "wasser", "pflanze"];

const anzeigeNamen = {
  feuer: "🔥 Feuer",
  wasser: "💧 Wasser",
  pflanze: "🌿 Pflanze"
};


const schlaegt = {
  feuer: "pflanze",
  wasser: "feuer",
  pflanze: "wasser"
};


const playerChoiceEl = document.getElementById("playerchoice");
const computerChoiceEl = document.getElementById("computerchoice");
const winnerEl = document.getElementById("winner");
const playerScoreEl = document.getElementById("playerScore");
const computerScoreEl = document.getElementById("computerScore");


function computerChoice() {
  const random = Math.floor(Math.random() * pokemon.length);
  return pokemon[random];
}

function getWinner(spielerElement, computerElement) {
  if (spielerElement === computerElement) {
    return 0;
  }
  if (schlaegt[spielerElement] === computerElement) {
    return 1;
  }
  return -1;
}

function play(spielerElement) {
  const computerElement = computerChoice();
  showChoices(spielerElement, computerElement);
  const winner = getWinner(spielerElement, computerElement);
  updateGameState(winner);
}


function showChoices(spielerElement, computerElement) {
  playerChoiceEl.textContent = "Du hast gewählt: " + anzeigeNamen[spielerElement];
  computerChoiceEl.textContent = "Computer hat gewählt: " + anzeigeNamen[computerElement];
}

function showResult(text, cssClass) {
  winnerEl.className = "";      
  void winnerEl.offsetWidth;    
  winnerEl.textContent = text;
  winnerEl.className = cssClass; 
}

function updateGameState(winner) {
  if (winner === 1) {
    showResult("Du hast gewonnen! 🎉", "win");
    playerScoreEl.textContent = Number(playerScoreEl.textContent) + 1;
  } else if (winner === 0) {
    showResult("Unentschieden!", "draw");
  } else {
    showResult("Computer hat gewonnen!", "lose");
    computerScoreEl.textContent = Number(computerScoreEl.textContent) + 1;
  }
}

function newRound() {
  playerChoiceEl.textContent = "";
  computerChoiceEl.textContent = "";
  winnerEl.textContent = "";
  playerScoreEl.textContent = "0";
  computerScoreEl.textContent = "0";
  winnerEl.className = "";
}


document.querySelectorAll(".choices button").forEach((button) => {
  button.addEventListener("click", () => play(button.dataset.choice));
});

document.getElementById("newGame").addEventListener("click", newRound);