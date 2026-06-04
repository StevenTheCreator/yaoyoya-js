const choices = ['rock', 'paper', 'scissors'];
const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");
const playerScoreDisplay = document.getElementById("playerScoreDisplay");
const computerScoreDisplay = document.getElementById("computerScoreDisplay");
let playerScore = 0;
let computerScore = 0;

function playGame(playerChoice){

    const computerChoice = choices[Math.floor(Math.random() * 3)];
    //console.log(computerChoice); Es buena practica para saber si funciona probar impri
    //miendo la formula mathRandom qu tengamos para saber si funciona.
    let result = "";

    if (playerChoice === computerChoice){
        result = "EMPATE!🤝";
    }else{
        switch(playerChoice){
            case "rock":
            result = (computerChoice === "scissors") ? "GANASTE!😎" : "PERDISTE!💩"
            break;
            case "paper":
            result = (computerChoice === "rock") ? "GANASTE!😎" : "PERDISTE!💩"
            break;
            case "scissors":
            result = (computerChoice === "paper") ? "GANASTE!😎" : "PERDISTE!💩"
            break;
        }
    }
        playerDisplay.textContent = `PLAYER: ${playerChoice}`;
        computerDisplay.textContent = `COMPUTER: ${computerChoice}`;
        resultDisplay.textContent = result;
        resultDisplay.classList.remove("greenText", "redText");

        switch(result){
            case "GANASTE!😎":
                resultDisplay.classList.add("greenText");
                playerScore++;
                playerScoreDisplay.textContent = playerScore;
                break;
            case "PERDISTE!💩":
                resultDisplay.classList.add("redText");
                computerScore++;
                computerScoreDisplay.textContent = computerScore;
                break;
        }
}
