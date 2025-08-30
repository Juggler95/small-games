let playerTurn = 0;
const squares = document.querySelectorAll(".squares");
const resetButton = document.getElementById("reset-button");

const header = document.getElementById("turn-indicator");
const topRow = document.getElementById("top-row");
const middleRow = document.getElementById("middle-row");
const bottomRow = document.getElementById("bottom-row");

let boardState = [0, 0, 0, 0, 0, 0, 0, 0, 0];
let winner = 0;

resetButton.addEventListener("click", function() {
  window.location.reload();
});

squares.forEach((button) => {
  button.addEventListener("click", function() {
    if (this.textContent !== "") return;
    playerTurn++;
    console.log(boardState);
    console.log(playerTurn);

    if (winner === 0) {
      if (playerTurn % 2 !== 0) {
        header.textContent = `Player 2s Turn`;
        this.textContent = "X";
        this.classList.add("X");
      } else {
        header.textContent = `Player 1s Turn`;
        this.textContent = "O";
        this.classList.add("O");
      }
    }

    checkBoardState();

    if (playerTurn >= 9 && winner === 0) {
      winner = 3;
      header.textContent = 'Tie😭'
    }
  });
});

function updateBoardState(markLocation) {
  if (playerTurn % 2 === 0) {
    boardState[markLocation] = 1;
  } else if (playerTurn % 2 !== 0) {
    boardState[markLocation] = 2;
  }
}

function checkBoardState() {
  //Checking the board state to see if there is any winning poisitions.
  // [0, 1, 2]
  // [3, 4, 5]
  // [6, 7, 8]
  if (
    (boardState[0] === boardState[1] &&
      boardState[0] === boardState[2] &&
      boardState[0] === 1 &&
      boardState[0] !== 0) ||
    (boardState[0] === boardState[3] &&
      boardState[3] === boardState[6] &&
      boardState[6] === 1 &&
      boardState[0] !== 0)
  ) {
    winner = 1;
    header.textContent = `Player 1 Wins!`;
  } else if (
    (boardState[0] === boardState[1] &&
      boardState[0] === boardState[2] &&
      boardState[0] === 2 &&
      boardState[0] !== 0) ||
    (boardState[0] === boardState[3] &&
      boardState[3] === boardState[6] &&
      boardState[6] === 1 &&
      boardState[0] !== 0)
  ) {
    header.textContent = `Player 2 Wins!`;
    winner = 1;
  }
  // [0, 1, 2]
  // [3, 4, 5]
  // [6, 7, 8]
  if (
    (boardState[3] === boardState[4] &&
      boardState[3] === boardState[5] &&
      boardState[3] === 1 &&
      boardState[3] !== 0) ||
    (boardState[1] === boardState[4] &&
      boardState[4] === boardState[7] &&
      boardState[7] === 1 &&
      boardState[1] !== 0)
  ) {
    winner = 1;
    header.textContent = `Player 1 Wins!`;
  } else if (
    (boardState[3] === boardState[4] &&
      boardState[3] === boardState[5] &&
      boardState[3] === 2 &&
      boardState[3] !== 0) ||
    (boardState[1] === boardState[4] &&
      boardState[4] === boardState[7] &&
      boardState[7] === 2 &&
      boardState[1] !== 0)
  ) {
    header.textContent = `Player 2 Wins!`;
    winner = 1;
  }
  // bottom row and right column checks
  // [0, 1, 2]
  // [3, 4, 5]
  // [6, 7, 8]
  if (
    (boardState[6] === boardState[7] &&
      boardState[6] === boardState[8] &&
      boardState[6] === 1 &&
      boardState[6] !== 0) ||
    (boardState[2] === boardState[5] &&
      boardState[5] === boardState[8] &&
      boardState[8] === 1 &&
      boardState[5] !== 0)
  ) {
    winner = 1;
    header.textContent = `Player 1 Wins!`;
  } else if (
    (boardState[6] === boardState[7] &&
      boardState[6] === boardState[8] &&
      boardState[6] === 2 &&
      boardState[6] !== 0) ||
    (boardState[2] === boardState[5] &&
      boardState[5] === boardState[8] &&
      boardState[8] === 2 &&
      boardState[5] !== 0)
  ) {
    header.textContent = `Player 2 Wins!`;
    winner = 1;
  }

  // Diagonla checks
  // [0, 1, 2]
  // [3, 4, 5]
  // [6, 7, 8]
  if (
    (boardState[0] === boardState[4] &&
      boardState[4] === boardState[8] &&
      boardState[8] === 1 &&
      boardState[0] !== 0) ||
    (boardState[2] === boardState[4] &&
      boardState[4] === boardState[6] &&
      boardState[6] === 1 &&
      boardState[2] !== 0)
  ) {
    winner = 1;
    header.textContent = `Player 1 Wins!`;
  } else if (
    (boardState[0] === boardState[4] &&
      boardState[4] === boardState[8] &&
      boardState[8] === 2 &&
      boardState[0] !== 0) ||
    (boardState[2] === boardState[4] &&
      boardState[4] === boardState[6] &&
      boardState[6] === 2 &&
      boardState[2] !== 0)
  ) {
    header.textContent = `Player 2 Wins!`;
    winner = 1;
  }
}
