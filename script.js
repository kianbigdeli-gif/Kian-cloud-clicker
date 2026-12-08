const STORAGE_KEY = "cloudClickerSave";

let score = 0;
let pointsPerClick = 1;
let rainCost = 100;
let rainLevel = 0;
let breezeCost = 500;
let breezeLevel = 0;
let stormCost = 2500;
let stormLevel = 0;
let messageTimer = null;

const scoreElement = document.querySelector("#score");
const pointsPerClickElement = document.querySelector("#points-per-click");
const clickTarget = document.querySelector("#click-target");
const messageArea = document.querySelector("#message-area");

const buyRainButton = document.querySelector("#buy-rain");
const rainCostElement = document.querySelector("#rain-cost");

const buyBreezeButton = document.querySelector("#buy-breeze");
const breezeCostElement = document.querySelector("#breeze-cost");

const buyStormButton = document.querySelector("#buy-storm");
const stormCostElement = document.querySelector("#storm-cost");

const resetButton = document.querySelector("#reset-btn");

function saveProgress() {
  const data = {
    score: score,
    pointsPerClick: pointsPerClick,
    rainCost: rainCost,
    rainLevel: rainLevel,
    breezeCost: breezeCost,
    breezeLevel: breezeLevel,
    stormCost: stormCost,
    stormLevel: stormLevel
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function loadProgress() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    return;
  }

  const data = JSON.parse(saved);
  if (typeof data.score === "number") {
    score = data.score;
  }
  if (typeof data.pointsPerClick === "number") {
    pointsPerClick = data.pointsPerClick;
  }
  if (typeof data.rainCost === "number") {
    rainCost = data.rainCost;
  }
  if (typeof data.rainLevel === "number") {
    rainLevel = data.rainLevel;
  }
  if (typeof data.breezeCost === "number") {
    breezeCost = data.breezeCost;
  }
  if (typeof data.breezeLevel === "number") {
    breezeLevel = data.breezeLevel;
  }
  if (typeof data.stormCost === "number") {
    stormCost = data.stormCost;
  }
  if (typeof data.stormLevel === "number") {
    stormLevel = data.stormLevel;
  }
}

function showMessage(text) {
  messageArea.textContent = text;
  clearTimeout(messageTimer);
  messageTimer = setTimeout(function () {
    messageArea.textContent = "";
  }, 1000);
}

function updateUpgradeButton(button, costElement, cost, label, bonus, level) {
  costElement.textContent = cost;
  button.innerHTML = label + ": +" + bonus + " per click (Lv. " + level + ", <span id=\"" + costElement.id + "\">" + cost + "</span> clouds)";
  if (score >= cost) {
    button.classList.remove("disabled");
  } else {
    button.classList.add("disabled");
  }
}

function updateDisplay() {
  scoreElement.textContent = score;
  pointsPerClickElement.textContent = pointsPerClick;

  updateUpgradeButton(buyRainButton, rainCostElement, rainCost, "Rain", 1, rainLevel);
  updateUpgradeButton(buyBreezeButton, breezeCostElement, breezeCost, "Breeze", 5, breezeLevel);
  updateUpgradeButton(buyStormButton, stormCostElement, stormCost, "Storm", 10, stormLevel);
}

function handleClick() {
  score += pointsPerClick;
  saveProgress();
  updateDisplay();
  showMessage("+" + pointsPerClick);
}

function buyRain() {
  if (score >= rainCost) {
    score -= rainCost;
    rainLevel += 1;
    pointsPerClick += 1;
    rainCost = Math.floor(rainCost * 1.25);
    saveProgress();
    updateDisplay();
    showMessage("Bought Rain (+1 per click)");
  } else {
    showMessage("You cannot afford this");
  }
}

function buyBreeze() {
  if (score >= breezeCost) {
    score -= breezeCost;
    breezeLevel += 1;
    pointsPerClick += 5;
    breezeCost = Math.floor(breezeCost * 1.25);
    saveProgress();
    updateDisplay();
    showMessage("Bought Breeze (+5 per click)");
  } else {
    showMessage("You cannot afford this");
  }
}

function buyStorm() {
  if (score >= stormCost) {
    score -= stormCost;
    stormLevel += 1;
    pointsPerClick += 10;
    stormCost = Math.floor(stormCost * 1.25);
    saveProgress();
    updateDisplay();
    showMessage("Bought Storm (+10 per click)");
  } else {
    showMessage("You cannot afford this");
  }
}

function resetGame() {
  const confirmed = confirm("Are you sure you want to reset all progress?");
  if (!confirmed) {
    return;
  }

  score = 0;
  pointsPerClick = 1;
  rainCost = 100;
  rainLevel = 0;
  breezeCost = 500;
  breezeLevel = 0;
  stormCost = 2500;
  stormLevel = 0;
  localStorage.removeItem(STORAGE_KEY);
  updateDisplay();
  showMessage("Progress reset");
}

clickTarget.addEventListener("click", handleClick);
buyRainButton.addEventListener("click", buyRain);
buyBreezeButton.addEventListener("click", buyBreeze);
buyStormButton.addEventListener("click", buyStorm);
resetButton.addEventListener("click", resetGame);

loadProgress();
updateDisplay();