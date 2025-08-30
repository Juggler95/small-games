let isFliped = false;
let flipedTiles = 0;
let movesLeft = 10;
let score = 0;
let highScore = localStorage.getItem("highScore");
let highScoreText = document.getElementById("high-score");

let tiles = document.querySelectorAll(".tiles");

const gameBoard = document.getElementById("game-board");
let movesLeftText = document.getElementById("moves-left");
let scoreText = document.getElementById("score-header");

let storedValues = [];

const tilesValues = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8];
let randomTileValue;
let boardState = [];

if (highScore) {
  highScoreText.textContent = `High Score: ${highScore}`;
}

//Runs before games starts
while (tilesValues.length > 0) {
  //Pick a random index
  // randomTileValue = tilesValues[Math.floor(Math.random() * tilesValues.length)];
  let randomIndex = Math.floor(Math.random() * tilesValues.length);

  // Get value at that index
  let value = tilesValues[randomIndex];

  //Push into board state
  boardState.push(value);

  // Remove it from tilesValues
  tilesValues.splice(randomIndex, 1);

  console.log(`Board State: ${boardState} length ${boardState.length}`);
}

tiles.forEach((button) => {
  button.addEventListener("click", function() {
    if (movesLeft !== 0 || score === 8) {
      isFliped = true;
      flipedTiles++;
      this.classList.add("fliped");
      console.log("clicked");
      this.style.backgroundColor = "green";

      this.textContent = boardState[this.dataset.value - 1];

      console.log(
        `tile index ${this.dataset.value - 1}, Tile Value ${boardState[this.dataset.value - 1]}`,
      );
      storedValues.push(this.dataset.value);
    }
    if (flipedTiles === 2) {
      checkTiles(storedValues);
      movesLeft--;
      console.log(movesLeft);
    }
  });
});

function checkTiles(value) {
  if (boardState[value[0] - 1] === boardState[value[1] - 1]) {
    document.querySelectorAll(".fliped").forEach((element) => {
      element.classList.add("stay-fliped");
    });

    document.querySelectorAll(".fliped").forEach((element) => {
      element.classList.remove("fliped");
    });
    score++;
    console.log(`score ${score}`);
    value.length = 0;
    setTimeout(() => {
      flipedTiles = 0;
      document.querySelectorAll(".fliped").forEach((element) => {
        element.style.backgroundColor = "red";
        element.textContent = "";
      });

      document.querySelectorAll(".stay-fliped").forEach((element) => {
        element.style.backgroundColor = "lightgray";
        element.style.color = "black";
      });

      console.log(`Fliped Tiles ${flipedTiles}`);
    }, 1000);
  } else {
    console.log(`score ${score}`);
    setTimeout(() => {
      flipedTiles = 0;
      value.length = 0;

      document.querySelectorAll(".fliped").forEach((element) => {
        element.style.backgroundColor = "red";
        element.textContent = "";
      });
      document.querySelectorAll(".fliped").forEach((element) => {
        element.classList.remove("fliped");
      });
    }, 1000);
  }
  movesLeftText.textContent = `Moves Left: ${movesLeft - 1}`;
  scoreText.textContent = `Score: ${score}`;
}

document.getElementById("reset-score").addEventListener("click", function() {
  localStorage.removeItem("highScore");
  window.location.reload();
});

document.getElementById("reset-button").addEventListener("click", function() {
  if (!highScore || score > highScore) {
    localStorage.setItem("highScore", score);
  }
  window.location.reload();
});
