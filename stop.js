let display = document.querySelector(".stopwatch h1");
let startBtn = document.querySelectorAll(".button img")[1];
let stopBtn = document.querySelectorAll(".button img")[0];
let resetBtn = document.querySelectorAll(".button img")[2];

let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;
let timer = null;

function updateDisplay(){
    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;
    let ms = milliseconds < 10 ? "00" + milliseconds :
             milliseconds < 100 ? "0" + milliseconds :
             milliseconds;

    display.innerHTML = `${h}:${m}:${s}:${ms}`;
}

function startTimer(){
    if(timer !== null) return;

    timer = setInterval(() => {

        milliseconds += 10;

        if(milliseconds == 1000){
            milliseconds = 0;
            seconds++;
        }

        if(seconds == 60){
            seconds = 0;
            minutes++;
        }

        if(minutes == 60){
            minutes = 0;
            hours++;
        }

        updateDisplay();

    },10);
}

function stopTimer(){
    clearInterval(timer);
    timer = null;
}

function resetTimer(){
    stopTimer();
    milliseconds = 0;
    seconds = 0;
    minutes = 0;
    hours = 0;
    updateDisplay();
}

startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);
