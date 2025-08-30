let wordText = document.getElementById("word-header");
let inputField = document.getElementById("inputField");
let wrongLettersCount = 0;
let correctLetters = 0;
let totalCorrectLetters = 0;
const words = [
  "juggling",
  "spider",
  "monkey",
  "time",
  "fire",
  "config",
  "programming",
  "death",
  "phone",
  "sorry",
  "pizza",
  "bottle",
  "monitor",
  "mouse",
  "computer",
  "water",
  "audio",
  "coffee",
  "keyboard",
  'would',
  'know',
  'people',
  'because',
  'piano',
  'backflip',
  'goverment',
  'company',
  'number',
  'problem',
  'laptop'
];
// replace with const
const randomWord = Math.floor(Math.random() * words.length);
const currentWord = words[randomWord];
let encodedWord = "";

for (i = 0; i < currentWord.length; i++) {
  encodedWord += "_";
  console.log(encodedWord);
  wordText.textContent = encodedWord.split("").join(" ");
}

let encodedWordArray = Array.from(encodedWord);

console.log(currentWord);

document
  .getElementById("keyboard-container")
  .addEventListener("click", (event) => {
    let clickedLetter = event.target.textContent;
    checkForLetter(clickedLetter);
    event.target.style.backgroundColor = "transparent";
    event.target.style.color = "transparent";
    event.target.style.border = "none";
    event.target.enabled = false;
  });

function checkForLetter(letter) {
  for (i = 0; i < currentWord.length; i++) {
    if (currentWord.charAt(i) === letter) {
      encodedWordArray[i] = `${letter}`;
      console.log(encodedWordArray);
      console.log(i);
      correctLetters++;
      totalCorrectLetters++;
      console.log(`totalCorrectLetters: ${totalCorrectLetters}`);
      console.log(`currentWord Length: ${currentWord.length}`);
    }
  }

  if (correctLetters === 0) {
    wrongLettersCount++;
    console.log(wrongLettersCount);
  }

  correctLetters = 0;
  encodedWord = encodedWordArray.join(" ");
  wordText.textContent = encodedWord;

  if (wrongLettersCount === 1) {
    document.getElementById("hangman-head").style.color = "black";
  } else if (wrongLettersCount === 2) {
    document.getElementById("hangman-body").style.color = "black";
  } else if (wrongLettersCount === 3) {
    document.getElementById("hangman-left-arm").style.color = "black";
  } else if (wrongLettersCount === 4) {
    document.getElementById("hangman-right-arm").style.color = "black";
  } else if (wrongLettersCount === 5) {
    document.getElementById("hangman-right-leg").style.color = "black";
  } else if (wrongLettersCount >= 6) {
    document.getElementById("hangman-left-leg").style.color = "black";
    document.getElementById("keyboard-container").classList.add("hidden");
    document
      .getElementById("keyboard-container")
      .classList.remove("keyboard-container");
    wordText.textContent = `The word is: ${currentWord} You lose!`;
    console.log(currentWord);
  }

  if (totalCorrectLetters === currentWord.length) {
    wordText.textContent = `The word is: ${currentWord} You Win!`;
    console.log(`you win`);
  }
}

document.getElementById("reset-button").addEventListener("click", () => {
  location.reload();
});
