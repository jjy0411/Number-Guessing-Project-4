let secretNumber = Math.floor(Math.random() * 100) + 1;
let guesses = 0;
let gameOver = false;
const guessHistory = [];

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const restartBtn = document.getElementById("restartBtn");
const message = document.getElementById("message");
const guessCount = document.getElementById("guessCount");
const guessHistoryDisplay = document.getElementById("guessHistory");

/**
 * Checks whether a guess is a number between 1 and 100.
 * @param {number} value - The guess to validate.
 * @returns {boolean} True if the guess is valid.
 */
function isValidGuess(value) {
    return !isNaN(value) && value >= 1 && value <= 100;
}

function checkGuess() {
    if (gameOver) {
        message.textContent = "Game is over. Press Restart to play again.";
        message.style.color = "purple";
        return;
    }

    const userGuess = Number(guessInput.value);

    if (!isValidGuess(userGuess)) {
        message.textContent = "Please enter a valid number between 1 and 100.";
        message.style.color = "black";
        return;
    }

    guesses++;
    guessHistory.push(userGuess);
    guessCount.textContent = "Number of guesses: " + guesses;
    guessHistoryDisplay.textContent =
        "Guess history: " + guessHistory.join(", ");

    if (userGuess === secretNumber) {
        message.textContent = "Correct! You guessed the number!";
        message.style.color = "green";
        gameOver = true;
        guessBtn.disabled = true;
    } else if (userGuess < secretNumber) {
        message.textContent = "Too low! Try again.";
        message.style.color = "orange";
    } else {
        message.textContent = "Too high! Try again.";
        message.style.color = "red";
    }

    guessInput.value = "";
    guessInput.focus();
}

function restartGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    guesses = 0;
    gameOver = false;
    guessHistory.length = 0;

    message.textContent = "Start guessing!";
    message.style.color = "#222";
    guessCount.textContent = "Number of guesses: 0";
    guessHistoryDisplay.textContent = "Guess history: ";
    guessInput.value = "";
    guessBtn.disabled = false;
    guessInput.focus();
}

guessBtn.addEventListener("click", checkGuess);
restartBtn.addEventListener("click", restartGame);

guessInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});