let playerScore = 0;
let computerScore = 0;

function getImagePath(choice, isComputer = false) {
  const dark = document.body.classList.contains("dark-theme");

  if (!isComputer) {
    // Player Images
    if (choice === "rock") return dark ?   "dark theme assets/fist_7467411 1 (1).png":"assets/dfist.png";
    if (choice === "paper") return dark ? "dark theme assets/five_7467399 1.png":"assets/dpaper.png" ;
    if (choice === "scissor") return dark ? "dark theme assets/two_7467378 1 (1).png": "assets/dscissor.png" ;
  } else {
    // Computer Images
    if (choice === "rock") return dark ?  "dark theme assets/fist_7467411 1.png": "assets/dcrock.png";
    if (choice === "paper") return dark ? "dark theme assets/five_7467399 1 (2).png" :"assets/dcpaper.png" ;
    if (choice === "scissor") return dark ? "dark theme assets/two_7467378 1.png": "assets/dcscisssor.png" ;
  }
}

function playerchoice(choice) {
  // Player Image
  let playerImage = getImagePath(choice, false);
  document.getElementById("playerimg").innerHTML = `<img src="${playerImage}" style="width:100%;height:100%;">`;

  // Computer Choice
  const options = ["rock", "paper", "scissor"];
  const computerChoice = options[Math.floor(Math.random() * 3)];
  let computerImage = getImagePath(computerChoice, true);
  document.getElementById("computerimg").innerHTML = `<img src="${computerImage}" style="width:100%;height:100%;">`;

  // Result
  let resultText = "";
  if (choice === computerChoice) resultText = "It's a Tie! 🤝";
  else if (
    (choice === "rock" && computerChoice === "scissor") ||
    (choice === "paper" && computerChoice === "rock") ||
    (choice === "scissor" && computerChoice === "paper")
  ) {
    resultText = "You Won! 🎉";
    playerScore++;
  } else {
    resultText = "Computer Won! 😢";
    computerScore++;
  }

  document.getElementById("result").value = resultText;
  document.getElementById("pscore").value = playerScore;
  document.getElementById("cscore").value = computerScore;
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  document.getElementById("pscore").value = 0;
  document.getElementById("cscore").value = 0;
  document.getElementById("result").value = "Make your move!";
  document.getElementById("playerimg").innerHTML = "";
  document.getElementById("computerimg").innerHTML = "";
}

// ==================== THEME TOGGLE ====================
const toggleBtn = document.getElementById("togglebtn");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");

  if (document.body.classList.contains("dark-theme")) {
    toggleBtn.textContent = "☀️";
  } else {
    toggleBtn.textContent = "🌑";
  }

  // Refresh images according to new theme
  resetImagesForTheme();
});

function resetImagesForTheme() {
  const playerImgTag = document.querySelector("#playerimg img");
  const compImgTag = document.querySelector("#computerimg img");

  if (playerImgTag) {
    const choice = playerImgTag.src.includes("rock") ? "rock" : 
                   playerImgTag.src.includes("paper") ? "paper" : "scissor";
    playerImgTag.src = getImagePath(choice, false);
  }

  if (compImgTag) {
    const choice = compImgTag.src.includes("rock") ? "rock" : 
                   compImgTag.src.includes("paper") ? "paper" : "scissor";
    compImgTag.src = getImagePath(choice, true);
  }
}

function gonext(){
    window.location.href="second.html";
}

function goreload(){
    window.location.reload();
}
