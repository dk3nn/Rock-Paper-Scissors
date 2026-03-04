let wins = 0;
let losses = 0;
let ties = 0;
let playerChoice = null;
let thinking = false;

const choices = document.querySelectorAll('.choice');
const computerDisplay = document.getElementById('computerChoice');
const thinkingText = document.getElementById('thinking');
const resultText = document.getElementById('result');
const winsSpan = document.getElementById('wins');
const lossesSpan = document.getElementById('losses');
const tiesSpan = document.getElementById('ties');
const resetBtn = document.getElementById('resetScore');

const moves = ["rock", "paper", "scissors"];
const images = {
    rock: "images/rock.png",
    paper: "images/paper.png",
    scissors: "images/scissors.png",
    qMark: "images/question-mark.png"
};

function getComputerChoice() {
    if(!playerChoice || thinking) return;

    thinking = true;
    let count = 0;
    computerDisplay.src = images.qMark;
    thinkingText.textContent = "Thinking...";

    const shuffle = setInterval(() => {
        computerDisplay.src = images[moves[Math.floor(Math.random() * 3)]];
        count++;
        
        if (count >= 6) {
            clearInterval(shuffle);
            const computerChoice = moves[Math.floor(Math.random() * 3)];
            computerDisplay.src = images[computerChoice];
            thinkingText.textContent = "";
            
            if (playerChoice === computerChoice) {
                ties++;
                resultText.textContent = "Tie!";
            } else if (
                (playerChoice === "rock" && computerChoice === "scissors") ||
                (playerChoice === "paper" && computerChoice === "rock") ||
                (playerChoice === "scissors" && computerChoice === "paper")
            ) {
                wins++;
                resultText.textContent = "You win!";
            } else {
                losses++;
                resultText.textContent = "You lose!";
            }
            
            updateScore();
            thinking = false;
        }
    }, 300);
}

function updateScore() {
    winsSpan.textContent = wins;
    lossesSpan.textContent = losses;
    tiesSpan.textContent = ties;
}

function resetGame() {
    playerChoice = null;
    computerDisplay.src = images.qMark;
    thinkingText.textContent = "";
    resultText.textContent = "Make your choice!";
    choices.forEach(c => c.classList.remove('selected'));
}

choices.forEach(choice => {
    choice.addEventListener('click', function() {
        if(thinking) return;
        choices.forEach(c => c.classList.remove('selected'));
        this.classList.add('selected');
        playerChoice = this.dataset.choice;
        getComputerChoice();
    });
});

resetBtn.addEventListener('click', () => {
    wins = losses = ties = 0;
    updateScore();
    resetGame();
});

resetGame();