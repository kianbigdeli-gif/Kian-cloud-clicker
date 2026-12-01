let score = 0;
let pointsPerClick = 1;
let rainCost = 10;

const scoreElement = document.querySelector("#score");
const pointsPerClickElement = document.querySelector("#points-per-click");
const clickTarget = document.querySelector("#click-target");
const messageArea = document.querySelector("#message-area");
const buyRainButton = document.querySelector("#buy-rain");
const rainCostElement = document.querySelector("#rain-cost");

function updateDisplay() {
  scoreElement.textContent = score;
  pointsPerClickElement.textContent = pointsPerClick;
  rainCostElement.textContent = rainCost;
}

function handleClick() {
  score += pointsPerClick;
  updateDisplay();
  messageArea.textContent = "+" + pointsPerClick;
}

function buyRain() {
  if (score >= rainCost) {
    score -= rainCost;
    pointsPerClick += 1;
    rainCost = Math.round(rainCost * 1.5);
    updateDisplay();
    messageArea.textContent = "Bought Rain (+1 per click)";
  } else {
    messageArea.textContent = "Not enough clouds!";
  }
}

clickTarget.addEventListener("click", handleClick);
buyRainButton.addEventListener("click", buyRain);

updateDisplay();