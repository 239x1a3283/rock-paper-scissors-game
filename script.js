let playerScore = 0;
let computerScore = 0;

function playGame(playerChoice){

    const choices = ["rock","paper","scissors"];

    const computerChoice =
    choices[Math.floor(Math.random()*3)];

    let result = "";

    if(playerChoice === computerChoice){
        result = "Draw!";
    }
    else if(
        (playerChoice==="rock" && computerChoice==="scissors") ||
        (playerChoice==="paper" && computerChoice==="rock") ||
        (playerChoice==="scissors" && computerChoice==="paper")
    ){
        result = "You Win!";
        playerScore++;
    }
    else{
        result = "Computer Wins!";
        computerScore++;
    }

    document.getElementById("userChoice").innerText =
    "Your Choice: " + playerChoice;

    document.getElementById("computerChoice").innerText =
    "Computer Choice: " + computerChoice;

    document.getElementById("gameResult").innerText =
    result;

    document.getElementById("playerScore").innerText =
    playerScore;

    document.getElementById("computerScore").innerText =
    computerScore;
}