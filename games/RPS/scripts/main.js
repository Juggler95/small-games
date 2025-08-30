let playerMove = 0;
const rockButton = document.getElementById("rock-button");
const paperButton = document.getElementById("paper-button");
const scissorsButton = document.getElementById("scissors-button");

let enemyObject;
let winStreak = 0;

function winner() {
  const randomMove = Math.floor(Math.random() * 3) + 1;
  let winState;

  // 1 = rock, 2 = paper, 3 = scissors

  if (randomMove < playerMove && playerMove !== 3) {
    winState = "You Won!";
    winStreak++;
  } else if (randomMove === 3 && playerMove === 1) {
    winState = "You Won!";
    winStreak++;
  } else if (randomMove === 2 && playerMove === 3) {
    winState = "You Won!";
    winStreak++;
  } else if (randomMove === 1 && playerMove === 3) {
    winState = "You Lose!";
    winStreak = 0;
  } else if (randomMove === playerMove) {
    winState = "Tie";
    winStreak = 0;
  } else {
    winState = "You Lose!";
    winStreak = 0;
  }

  console.log(playerMove);
  console.log(randomMove);
  console.log(winState);

  if (randomMove === 1) {
    enemyObject = "Rock";
  } else if (randomMove === 2) {
    enemyObject = "Paper";
  } else if (randomMove === 3) {
    enemyObject = "Scissors";
  }

  if (playerMove === 1) {
    playerMove = "Rock";
  } else if (playerMove === 2) {
    playerMove = "Paper";
  } else if (playerMove === 3) {
    playerMove = "Scissors";
  }

  document.getElementById(
    "header-text"
  ).textContent = `${winState} You played ${playerMove}, They played ${enemyObject}.`;

  document.getElementById('win-streak').textContent = `Win Streak: ${winStreak}.`;
}
