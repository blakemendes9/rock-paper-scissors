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
        return rock;
    } else if (computerChoice <= 0.66) {
        return paper;
    } else {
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
    // RETURN the player's choice
    return playerChoice;
}
