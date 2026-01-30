const board = document.getElementById("board");

let player1 = 1;
let player2 = 1;
let currentPlayer = 1;

// Snakes & Ladders (same logic as real board)
const snakes = {
  17: 7,
  54: 34,
  62: 19,
  98: 79
};

const ladders = {
  3: 22,
  8: 26,
  20: 38,
  41: 60
};

// Create board
for (let i = 100; i >= 1; i--) {
  const cell = document.createElement("div");
  cell.className = "cell";
  cell.id = "cell-" + i;
  cell.innerText = i;
  board.appendChild(cell);
}

function updateBoard() {
  document.querySelectorAll(".player1, .player2").forEach(e => e.remove());

  let p1 = document.createElement("div");
  p1.className = "player1";
  document.getElementById("cell-" + player1).appendChild(p1);

  let p2 = document.createElement("div");
  p2.className = "player2";
  document.getElementById("cell-" + player2).appendChild(p2);

  document.getElementById("p1").innerText = player1;
  document.getElementById("p2").innerText = player2;
  document.getElementById("turn").innerText =
    `Player ${currentPlayer} Turn`;
}

function rollDice() {
  let dice = Math.floor(Math.random() * 6) + 1;
  document.getElementById("dice").innerText = "Dice: " + dice;

  let pos = currentPlayer === 1 ? player1 : player2;
  pos += dice;
  if (pos > 100) pos = 100;

  if (snakes[pos]) {
    alert("🐍 Snake Bite!");
    pos = snakes[pos];
  }

  if (ladders[pos]) {
    alert("🪜 Ladder Up!");
    pos = ladders[pos];
  }

  if (pos === 100) {
    alert(`🎉 Player ${currentPlayer} WON!`);
    location.reload();
  }

  if (currentPlayer === 1) {
    player1 = pos;
    currentPlayer = 2;
  } else {
    player2 = pos;
    currentPlayer = 1;
  }

  updateBoard();
}

updateBoard();
