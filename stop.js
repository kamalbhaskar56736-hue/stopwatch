let display = document.querySelector(".stopwatch h1");

let buttons = document.querySelectorAll(".button img");
let stopBtn = buttons[0];
let startBtn = buttons[1];
let resetBtn = buttons[2];

let ms = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;
let timer = null;

function updateDisplay() {
    let h = String(hours).padStart(2, "0");
    let m = String(minutes).padStart(2, "0");
    let s = String(seconds).padStart(2, "0");
    let milli = String(ms).padStart(2, "0");

    display.innerHTML = `${h}:${m}:${s}:${milli}`;
}

function startTimer() {
    if (timer !== null) return;

    timer = setInterval(() => {

        ms++;  // 0 → 99

        if (ms == 100) {
            ms = 0;
            seconds++;
        }

        if (seconds == 60) {
            seconds = 0;
            minutes++;
        }

        if (minutes == 60) {
            minutes = 0;
            hours++;
        }

        updateDisplay();

    }, 10); // 10ms = fast update
}

function stopTimer() {
    clearInterval(timer);
    timer = null;
}

function resetTimer() {
    stopTimer();
    ms = 0;
    seconds = 0;
    minutes = 0;
    hours = 0;
    updateDisplay();
}

startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);