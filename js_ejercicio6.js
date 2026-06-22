var timerBox = document.getElementById("timer");
var startTimerButton = document.getElementById("start-timer");
var pauseTimerButton = document.getElementById("pause-timer");
var resetTimerButton = document.getElementById("reset-timer");
var totalSeconds = 0;
var timerInterval = null;

function twoDigits(number) {
  if (number < 10) {
    return "0" + number;
  }

  return "" + number;
}

function updateTimer() {
  var hours = Math.floor(totalSeconds / 3600);
  var minutes = Math.floor((totalSeconds % 3600) / 60);
  var seconds = totalSeconds % 60;

  timerBox.textContent = twoDigits(hours) + ":" + twoDigits(minutes) + ":" + twoDigits(seconds);
}

startTimerButton.addEventListener("click", function () {
  if (timerInterval !== null) {
    return;
  }

  timerInterval = setInterval(function () {
    totalSeconds = totalSeconds + 1;
    updateTimer();
  }, 1000);
});

pauseTimerButton.addEventListener("click", function () {
  clearInterval(timerInterval);
  timerInterval = null;
});

resetTimerButton.addEventListener("click", function () {
  clearInterval(timerInterval);
  timerInterval = null;
  totalSeconds = 0;
  updateTimer();
});
