let firstNumberEl = document.getElementById("firstNumber");
let secondNumberEl = document.getElementById("secondNumber");
let gameResultEl = document.getElementById("gameResult");
let userInputEl = document.getElementById("userInput");

let successText = "Congratulations You got it right!";
let invalidText = "Please Try Again!";

function restartGame() {
    let firstRandom = Math.random() * 100;
    let secondRandom = Math.random() * 100;
    firstNumberEl.textContent = Math.ceil(firstRandom);
    secondNumberEl.textContent = Math.ceil(secondRandom);
    gameResultEl.textContent = "";
    userInputEl.textContent = "";
}
restartGame();

function checkResult() {
    let firstNumberElVal = parseInt(firstNumberEl.textContent);
    let secondNumberElVal = parseInt(secondNumberEl.textContent);
    let resultVal = firstNumberElVal + secondNumberElVal;
    let userInputElVal = parseInt(userInputEl.value);

    if (userInputElVal === resultVal) {
        gameResultEl.textContent = successText;
        gameResultEl.style.backgroundColor = "#028aof";
    } else {
        gameResultEl.textContent = invalidText;
        gameResultEl.style.backgroundColor = "#1e217c";
    }
}