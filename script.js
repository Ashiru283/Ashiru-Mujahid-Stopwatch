let startBtn = document.getElementById("start");
let stopBtn = document.getElementById("stop");
let resetBtn = document.getElementById("reset");
let lapBtn = document.getElementById("lap");
let themeBtn = document.getElementById("toggle-theme");
let display = document.getElementById("display");
let laps = document.getElementById("laps");

let hours = 0, minutes = 0, seconds = 0, milliseconds = 0;
let timer = null;
let lapCount = 0;

// Format time with leading zeros
function formatTime(num, size) {
  let s = "000" + num;
  return s.substr(s.length - size);
}

// Update display
function updateDisplay() {
  display.textContent =
    formatTime(hours, 2) + ":" +
    formatTime(minutes, 2) + ":" +
    formatTime(seconds, 2) + ":" +
    formatTime(milliseconds, 3);
}

// Start Timer
function startTimer() {
  if (timer !== null) return; // Prevent multiple timers

  timer = setInterval(() => {
    milliseconds += 10;
    if (milliseconds >= 1000) {
      milliseconds = 0;
      seconds++;
    }
    if (seconds >= 60) {
      seconds = 0;
      minutes++;
    }
    if (minutes >= 60) {
      minutes = 0;
      hours++;
    }
    updateDisplay();
  }, 10);
}

// Stop Timer
function stopTimer() {
  clearInterval(timer);
  timer = null;
}

// Reset Timer
function resetTimer() {
  stopTimer();
  hours = minutes = seconds = milliseconds = 0;
  updateDisplay();
  laps.innerHTML = "";
  lapCount = 0;
}

// Record Lap with numbering
function recordLap() {
  lapCount++;
  let li = document.createElement("li");
  li.textContent = "Lap " + lapCount + ": " + display.textContent;
  laps.appendChild(li);
}

// Toggle Theme
function toggleTheme() {
  document.body.classList.toggle("dark");
}

// Event Listeners
startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);
lapBtn.addEventListener("click", recordLap);
themeBtn.addEventListener("click", toggleTheme);

// Initialize display
updateDisplay();
