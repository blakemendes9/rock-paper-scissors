// Initialize player and computer scores
let playerScore = 0;
let computerScore = 0;
// Initialize tie count
let tie = 0;
// Initialize round number
let round = 1;

// Function to get the computer's choice
function getComputerChoice() {
    const rock = "rock";
    const paper = "paper";
    const scissors = "scissors";
    // Generate a random number between 0 and 1
    const computerChoice = Math.random();
    //IF computerChoice is less than or equal to 0.33, return rock
    //ELSE IF computerChoice is less than or equal to 0.66, return paper
    //ELSE return scissors
    if (computerChoice <= 0.33) {
        //Display the computer's choice
        console.log('Computer choice:', rock);
        // RETURN the computer's choice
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
    // Prompt the player to choose rock, paper, or scissors
    // Convert the input to lowercase
    const playerChoice = prompt("Choose rock, paper, or scissors: ").toLowerCase();
    // Validate the player's choice
    if (playerChoice !== "rock" && playerChoice !== "paper" && playerChoice !== "scissors") {
        // IF the choice is invalid, alert the player and prompt again
        alert("Invalid choice. Please choose rock, paper, or scissors.");
        // Call the function recursively to prompt the player again
        return getPlayerChoice();
    }
    //Display the player's choice
    console.log('Player choice:', playerChoice);
    // RETURN the player's choice
    return playerChoice;
}

// Function to play a round of the game
function playRound(playerChoice, computerChoice) {
    // IF the player's choice matches the computer's choice, it's a tie
    // ELSE IF the player's choice beats the computer's choice, the player wins
    // ELSE the computer wins
    if (playerChoice === computerChoice) {
        console.log('It\'s a tie!');
        tie++;
    } else if (playerChoice === 'rock' && computerChoice === 'scissors') {
        console.log('Player wins!');
        // Increment the player's score
        playerScore++;
    } else if (playerChoice === 'paper' && computerChoice === 'rock') {
        console.log('Player wins!');
        playerScore++;
    } else if (playerChoice === 'scissors' && computerChoice === 'paper') {
        console.log('Player wins!');
        playerScore++;
    } else {
        console.log('Computer wins!');
        // Increment the computer's score
        computerScore++;
    }
}

// Function to play the game
function playGame() {
    // Initialize the round counter if it doesn't exist
    if (round < 6) {
        console.log(`Round ${round}`);
        // Get the player's and computer's choices
        const playerChoice = getPlayerChoice();
        const computerChoice = getComputerChoice();
        // Play a round of the game
        playRound(playerChoice, computerChoice);
        // Increment the round counter and play the next round
        round++;
        // Call the function recursively to play the next round
        return playGame();
    }else {
        // Check the winner after all rounds are played
        checkWinner();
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
    // IF the player's score is greater than the computer's score, the player wins
    // ELSE IF the computer's score is greater than the player's score, the computer wins
    // ELSE the game ends in a tie
    if (playerScore > computerScore) {
        console.log('Player wins the game!');
    } else if (computerScore > playerScore) {
        console.log('Computer wins the game!');
    } else {
        console.log('The game ends in a tie!');
    }
}

// Start the game
playGame();