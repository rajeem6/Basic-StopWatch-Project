const startBtn = document.querySelector(".stopwatch__start");
const stopBtn = document.querySelector(".stopwatch__stop");
const resetBtn = document.querySelector(".stopwatch__reset");
const minutes = document.querySelector(".timer__minutes");
const seconds = document.querySelector(".timer__seconds");
const milliseconds = document.querySelector(".timer__milliseconds");
let timerId = null;
let elapsedTime = 0;
let startTime = 0;

startBtn.addEventListener("click", () => {
  handleTimer();
});

stopBtn.addEventListener("click", () => {
  stopTimer();
});

resetBtn.addEventListener("click", () => {
  resetTimer();
});

function handleTimer() {
  if (timerId !== null) {
    return;
  }

  startTime = performance.now();

  timerId = setInterval(() => {
    elapsedTime += performance.now() - startTime;
    startTime = performance.now();
    console.log("stopwatch started!");
    const remainingTime = Math.floor(elapsedTime % 60000);
    const calculatedMinutes = Math.floor(elapsedTime / 60000);
    const calculatedSeconds = Math.floor(remainingTime / 1000);
    const calculatedMilliseconds = remainingTime % 1000;

    minutes.textContent = calculatedMinutes;
    seconds.textContent = calculatedSeconds;
    milliseconds.textContent = calculatedMilliseconds;
  }, 10);
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

function resetTimer() {
  elapsedTime = 0;
  clearInterval(timerId);
  timerId = null;

  minutes.textContent = "00";
  seconds.textContent = "00";
  milliseconds.textContent = "000";
}
