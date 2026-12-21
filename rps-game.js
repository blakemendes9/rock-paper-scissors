const playerScoreElement = document.getElementById('player-score-value');
const computerScoreElement = document.getElementById('computer-score-value');
const resultElement = document.getElementById('result');
const choicePromptElement = document.getElementById('choice-prompt');
const rockButton = document.getElementById('rock');
const paperButton = document.getElementById('paper');
const scissorsButton = document.getElementById('scissors');
const resetButton = document.getElementById('reset');

let playerScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const choices = ['Rock', 'Paper', 'Scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function updateScore(btn) {
    const computerChoice = getComputerChoice();
    if (btn === computerChoice) {
        resultElement.textContent = `It\'s a tie! You chose ${btn} and the computer chose ${computerChoice}.`;
        return;
    }

    if (btn === 'Rock' && computerChoice === 'Scissors') {
        playerScore++;
        resultElement.textContent = `You won! You chose ${btn} and the computer chose ${computerChoice}.`;
        return;
    } else if (btn === 'Paper' && computerChoice === 'Rock') {
        playerScore++;
        resultElement.textContent = `You won! You chose ${btn} and the computer chose ${computerChoice}.`;
        return;
    } else if (btn === 'Scissors' && computerChoice === 'Paper') {
        playerScore++;
        resultElement.textContent = `You won! You chose ${btn} and the computer chose ${computerChoice}.`;
        return;
    }
    computerScore++;
    resultElement.textContent = `Computer won! You chose ${btn} and the computer chose ${computerChoice}.`;
    return;
}

function updateGameRound(btn) {
    updateScore(btn);
    playerScoreElement.textContent = playerScore;
    computerScoreElement.textContent = computerScore;
    if (playerScore === 5) {
        resultElement.innerHTML = '<p id="game-over">GAME OVER!</p><p>Player wins.</p>';
        choicePromptElement.textContent = 'Reset Game?';
        rockButton.style.display = 'none';
        paperButton.style.display = 'none';
        scissorsButton.style.display = 'none';
        resetButton.style.display = 'block';
        resetButton.addEventListener('click', resetGame);
    } else if (computerScore === 5) {
        resultElement.innerHTML = '<p id="game-over">GAME OVER!</p><p>Computer wins.</p>';
        choicePromptElement.textContent = 'Reset Game?';
        rockButton.style.display = 'none';
        paperButton.style.display = 'none';
        scissorsButton.style.display = 'none';
        resetButton.style.display = 'block';
        resetButton.addEventListener('click', resetGame);
    }
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    playerScoreElement.textContent = playerScore;
    computerScoreElement.textContent = computerScore;
    resultElement.textContent = '';
    rockButton.style.display = 'block';
    paperButton.style.display = 'block';
    scissorsButton.style.display = 'block';
    resetButton.style.display = 'none';
}

rockButton.addEventListener('click', () => updateGameRound('Rock'));
paperButton.addEventListener('click', () => updateGameRound('Paper'));
scissorsButton.addEventListener('click', () => updateGameRound('Scissors'));