let choices = ['rock', 'paper', 'scissors'];

let humanScore = 0, computerScore = 0;

const rock = document.querySelector("#rock");
const paper = document.querySelector("#paper");
const scissors = document.querySelector("#scissors");

const score = document.querySelector(".score");

const pcChoice = document.querySelector(".pc");
const resultEl = document.querySelector(".result");

const buttons = document.querySelectorAll("button");

rock.addEventListener("click", () => playRound(0, getComputerChoice()));
paper.addEventListener("click", () => playRound(1, getComputerChoice()));
scissors.addEventListener("click", () => playRound(2, getComputerChoice()));

function disableButtons() {
    buttons.forEach((button) => {
        button.disabled = true;
    })
}

function enableButtons() {
    buttons.forEach((button) => {
        button.disabled = false;
    })
}

function getComputerChoice() {
    let randomFloat = Math.random();
    if (randomFloat < 0.33) return 0;
    if (randomFloat < 0.66) return 1;
    return 2;
}

function playRound(humanNum, computerNum) {
    disableButtons();
    let humanChoice = choices[humanNum];
    let computerChoice = choices[computerNum];
    let result = "";
    let resetting = false;
    console.log(humanNum);
    console.log(computerNum);

    if (humanNum === computerNum) {
        result = "Tie! Try again.";
    }

    else if ((humanNum+1)%3 === computerNum) {
        computerScore++ ;
        result = "You lose! " + computerChoice + " beats " + humanChoice;
    }

    else {
        humanScore++ ;
        result = "You win! " + humanChoice + " beats " + computerChoice;
    }

    console.log(result);
    pcChoice.textContent = "PC chose ...";
    resultEl.textContent = '';

    function resetScore(win) {
        resultEl.textContent = 'You ' + win + '! Resetting score in 3 seconds...';
        humanScore = 0, computerScore = 0;
    }

    function resetDisplay() {
        score.textContent = "(You) 0 : 0 (PC)";
        pcChoice.textContent = "";
        resultEl.textContent = '';
    }

    setTimeout(function() {
        pcChoice.textContent = "PC chose ... " + computerChoice + "!";
        resultEl.textContent = result;
        score.textContent = "(You) " + humanScore + ' : ' + computerScore + " (PC)";
        if (humanScore === 5) {
            resetScore("win");
            setTimeout(resetDisplay, 3000);
            resetting = true;
        }

        if (computerScore === 5) {
            resetScore("lose");
            setTimeout(resetDisplay, 3000);
            resetting = true;
        }

        if (resetting) {
            setTimeout(enableButtons, 3000);
            resetting = false;
        }

        else enableButtons();
    }, 2000);
}
