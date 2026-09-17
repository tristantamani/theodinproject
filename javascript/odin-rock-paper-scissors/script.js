function getComputerChoice() {
    let computerChoice = Math.floor(Math.random() * 3) + 1;

    return computerChoice === 1 ? "rock" :
        computerChoice === 2 ? "paper" :
            computerChoice === 3 ? "scissors" : undefined;
}

let humanScore = 0;
let computerScore = 0;

function playRound(event) {
    let humanChoice = event.target.id;
    let computerChoice = getComputerChoice();

    const result = document.querySelector("#result")
    const text = document.createElement("p");

    if (humanChoice === "rock") {
        if (computerChoice === "paper") {
            computerScore += 1;
            text.textContent = "Computer picked " + computerChoice + "!\nYou lose! Paper beats rock.";
        } else if (computerChoice === "scissors") {
            humanScore += 1;
            return text.textContent = "Computer picked " + computerChoice + "!\nYou win! Rock beats scissors.";
        } else {
            return text.textContent = "Computer picked " + computerChoice + "!\nNo one wins, it's a tie!";
        }
    } else if (humanChoice === "paper") {
        if (computerChoice === "scissors") {
            computerScore += 1;
            return console.log("Computer picked " + computerChoice + "!\nYou lose! Scissors beats paper.");
        } else if (computerChoice === "rock") {
            humanScore += 1;
            return console.log("Computer picked " + computerChoice + "!\nYou win! Paper beats rock.");
        } else {
            return console.log("Computer picked " + computerChoice + "!\nNo one wins, it's a tie!");
        }
    } else if (humanChoice === "scissors") {
        if (computerChoice === "rock") {
            computerScore += 1;
            return console.log("Computer picked " + computerChoice + "!\nYou lose! Rock beats scissors.");
        } else if (computerChoice === "paper") {
            humanScore += 1;
            return console.log("Computer picked " + computerChoice + "!\nYou win! Scissors beats paper.");
        } else {
            return console.log("Computer picked " + computerChoice + "!\nNo one wins, it's a tie!");
        }
    }
}

if (humanScore > computerScore) {
    console.log("Your total score is " + humanScore + ".\nThe computer's score is " + computerScore + ".\nYou are the winner!");
} else if (humanScore < computerScore) {
    console.log("Your total score is " + humanScore + ".\nThe computer's score is " + computerScore + ".\nYou are the loser!");
} else {
    console.log("Your total score is " + humanScore + ".\nThe computer's score is " + computerScore + ".\nIt's a tie!");
}

const rockButton = document.querySelector("#rock");
const paperButton = document.querySelector("#paper");
const scissorsButton = document.querySelector("#scissors");

rockButton.addEventListener("click", playRound);
paperButton.addEventListener("click", playRound);
scissorsButton.addEventListener("click", playRound);