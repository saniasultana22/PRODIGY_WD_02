let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let running = false;
let lapCounter = 1;

const display = document.getElementById("display");
const dateTime = document.getElementById("date-time");
const laps = document.getElementById("laps");
const progressCircle = document.querySelector(".progress");

const radius = 100;
const circumference = 2 * Math.PI * radius;

progressCircle.style.strokeDasharray = circumference;
progressCircle.style.strokeDashoffset = circumference;

function formatTime(ms) {
  const hours = Math.floor(ms / 3600000);
  const minutes = Math.floor((ms % 3600000) / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const milliseconds = Math.floor((ms % 1000) / 10);

  return (
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0") + "." +
    String(milliseconds).padStart(2, "0")
  );
}

function updateDisplay() {
  const currentTime = Date.now() - startTime + elapsedTime;
  display.textContent = formatTime(currentTime);

  const seconds = (currentTime / 1000) % 60;
  const progress = circumference - (seconds / 60) * circumference;
  progressCircle.style.strokeDashoffset = progress;
}

function updateDateTime() {
  dateTime.textContent = new Date().toLocaleString();
}

setInterval(updateDateTime, 1000);
updateDateTime();

document.getElementById("start").onclick = () => {
  if (!running) {
    startTime = Date.now();
    timerInterval = setInterval(updateDisplay, 10);
    running = true;
  }
};

document.getElementById("pause").onclick = () => {
  if (running) {
    clearInterval(timerInterval);
    elapsedTime += Date.now() - startTime;
    running = false;
  }
};

document.getElementById("resume").onclick = () => {
  if (!running && elapsedTime > 0) {
    startTime = Date.now();
    timerInterval = setInterval(updateDisplay, 10);
    running = true;
  }
};

document.getElementById("reset").onclick = () => {
  clearInterval(timerInterval);
  running = false;
  elapsedTime = 0;
  startTime = 0;
  lapCounter = 1;
  display.textContent = "00:00:00.00";
  laps.innerHTML = "";
  progressCircle.style.strokeDashoffset = circumference;
};

document.getElementById("lap").onclick = () => {
  if (running) {
    const li = document.createElement("li");
    li.innerHTML = `<span>Lap ${lapCounter}</span><span>${display.textContent}</span>`;
    laps.appendChild(li);
    lapCounter++;
  }
};

document.getElementById("theme").onclick = () => {
  document.body.classList.toggle("light-mode");
};

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    if (running) {
      document.getElementById("pause").click();
    } else {
      elapsedTime === 0
        ? document.getElementById("start").click()
        : document.getElementById("resume").click();
    }
  }

  if (e.key.toLowerCase() === "r") {
    document.getElementById("reset").click();
  }

  if (e.key.toLowerCase() === "l") {
    document.getElementById("lap").click();
  }
});