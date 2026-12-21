const playerScoreElement = document.getElementById('player-score-value');
const computerScoreElement = document.getElementById('computer-score-value');
const resultElement = document.getElementById('result');
const rockButton = document.getElementById('rock');
const paperButton = document.getElementById('paper');
const scissorsButton = document.getElementById('scissors');
const resetButton = document.getElementById('reset');

let playerScore = 0;
let computerScore = 0;

playerScoreElement.textContent = playerScore;
computerScoreElement.textContent = computerScore;

function getComputerChoice() {
    const choices = ['Rock', 'Paper', 'Scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

