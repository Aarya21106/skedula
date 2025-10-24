let timerInterval;
let isRunning = false;
let hours = 0;
let minutes = 0;
let seconds = 0;

function updateTime() {
  seconds++;
  if (seconds >= 60) {
    seconds = 0;
    minutes++;
  }
  if (minutes >= 60) {
    minutes = 0;
    hours++;
  }

  // Update the timer display
  document.getElementById('timer').textContent = `${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}`;
}

function formatTime(time) {
  return time < 10 ? '0' + time : time;
}

function startTimer() {
  if (!isRunning) {
    isRunning = true;
    timerInterval = setInterval(updateTime, 1000);
  }
}

function stopTimer() {
  if (isRunning) {
    isRunning = false;
    clearInterval(timerInterval);
  }
}
