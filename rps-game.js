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
