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

    if (humanScore < 5 && computerScore < 5) {
        if (humanChoice === "rock" && computerChoice === "paper" ||
            humanChoice === "paper" && computerChoice === "scissors" ||
            humanChoice === "scissors" && computerChoice === "rock"
        ) {
            computerScore += 1;
            text.textContent = "Computer picked " + computerChoice +
                "!\nYou lose! " + computerChoice + " beats " + humanChoice + ".";
        } else if (humanChoice === "rock" && computerChoice === "scissors" ||
            humanChoice === "paper" && computerChoice === "rock" ||
            humanChoice === "scissors" && computerChoice === "paper"
        ) {
            humanScore += 1;
            text.textContent = "Computer picked " + computerChoice +
                "!\nYou win! " + humanChoice + " beats " + computerChoice + ".";
        } else {
            text.textContent = "Computer picked " + computerChoice +
                "!\nNo one wins, it's a tie!";
        }
    } else {
        if (humanScore > computerScore) {
            text.textContent = "Your total score is " + humanScore +
                ".\nThe computer's score is " + computerScore + ".\nYou are the winner!";
        } else if (humanScore < computerScore) {
            text.textContent = "Your total score is " + humanScore +
                ".\nThe computer's score is " + computerScore + ".\nYou are the loser!";
        } else {
            text.textContent = "Your total score is " + humanScore +
                ".\nThe computer's score is " + computerScore + ".\nIt's a tie!";
        }
    }

    result.appendChild(text);
}

const rockButton = document.querySelector("#rock");
const paperButton = document.querySelector("#paper");
const scissorsButton = document.querySelector("#scissors");

rockButton.addEventListener("click", playRound);
paperButton.addEventListener("click", playRound);
scissorsButton.addEventListener("click", playRound);