let playerScore = 0;
let computerScore = 0;
let tie = 0;
let round = 1;

// Function to get the computer's choice
function getComputerChoice() {
    const rock = "rock";
    const paper = "paper";
    const scissors = "scissors";
    // Generate a random number between 0 and 1
    const computerChoice = Math.random();
    if (computerChoice <= 0.33) {
        console.log('Computer choice:', rock);
        return rock;
    } else if (computerChoice <= 0.66) {
        console.log('Computer choice:', paper);
        return paper;
    } else {
        console.log('Computer choice:', scissors);
        return scissors;
    }
}

// Function to get the player's choice
function getPlayerChoice() {
    // Prompt the player to choose rock, paper, or scissors and convert the input to lowercase
    const playerChoice = prompt("Choose rock, paper, or scissors: ").toLowerCase();
    // Validate the player's choice
    if (!playerChoice) {
        alert("No choice made. Please choose rock, paper, or scissors.");
        return getPlayerChoice(); // Call the function recursively to prompt the player again
    }else if (playerChoice !== "rock" && playerChoice !== "paper" && playerChoice !== "scissors") {
        alert("Invalid choice. Please choose rock, paper, or scissors.");
        return getPlayerChoice();
    }
    console.log('Player choice:', playerChoice);
    return playerChoice;
}

// Function to play a round of the game
function playRound(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        console.log('It\'s a tie!');
        tie++;
    } else if (playerChoice === 'rock' && computerChoice === 'scissors') {
        console.log('Player wins!');
        playerScore++;
    } else if (playerChoice === 'paper' && computerChoice === 'rock') {
        console.log('Player wins!');
        playerScore++;
    } else if (playerChoice === 'scissors' && computerChoice === 'paper') {
        console.log('Player wins!');
        playerScore++;
    } else {
        console.log('Computer wins!');
        computerScore++;
    }
}

// Function to check the winner after all rounds are played
function checkWinner() {
    // Display the final scores and determine the winner
    console.log('------------')
    console.log('Final score:');
    console.log('Player score:', playerScore);
    console.log('Computer score:', computerScore);
    console.log('Tie count:', tie);
    console.log('------------')
    // Determine the winner based on the final scores
    if (playerScore > computerScore) {
        console.log('Player wins the game!');
    } else if (computerScore > playerScore) {
        console.log('Computer wins the game!');
    } else {
        console.log('The game ends in a tie!');
    }
}

// Function to play the game
function playGame() {
    if (round < 6) {
        console.log(`Round ${round}`);
        const playerChoice = getPlayerChoice();
        const computerChoice = getComputerChoice();
        playRound(playerChoice, computerChoice);
        round++;
        return playGame();
    }else {
        checkWinner();
    }
}

// Start the game
playGame();