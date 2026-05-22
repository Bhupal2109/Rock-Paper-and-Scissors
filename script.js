let userScore = 0;
let computerScore = 0;

function playGame(userChoice){

  const choices = ["Rock","Paper","Scissors"];

  const randomIndex = Math.floor(Math.random() * 3);

  const computerChoice = choices[randomIndex];

  document.getElementById("userChoice").innerHTML =
  "You: " + userChoice;

  document.getElementById("computerChoice").innerHTML =
  "CPU: " + computerChoice;

  let result = "";

  if(userChoice === computerChoice){

    result = "🤝 Draw Match";

  }

  else if(
    (userChoice === "Rock" && computerChoice === "Scissors") ||
    (userChoice === "Paper" && computerChoice === "Rock") ||
    (userChoice === "Scissors" && computerChoice === "Paper")
  ){

    result = "🎉 You Win!";
    userScore++;

  }

  else{

    result = "😢 Computer Wins";
    computerScore++;

  }

  document.getElementById("result").innerHTML = result;

  document.getElementById("userScore").innerHTML = userScore;

  document.getElementById("computerScore").innerHTML = computerScore;

}

function resetGame(){

  userScore = 0;
  computerScore = 0;

  document.getElementById("userScore").innerHTML = 0;
  document.getElementById("computerScore").innerHTML = 0;

  document.getElementById("userChoice").innerHTML = "You: -";

  document.getElementById("computerChoice").innerHTML = "CPU: -";

  document.getElementById("result").innerHTML =
  "Start Playing!";

}