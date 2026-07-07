let seconds = 0;
let tens = 0;
let interval;
let getSeconds = document.querySelector('.seconds');
let getTens = document.querySelector('.tens');
let btnStart = document.querySelector('.btn-start');
let btnStop = document.querySelector('.btn-Stop');
let btnReset = document.querySelector('.btn-reset');
let ringFill = document.querySelector('.progress-ring-fill');
const circumference = 2 * Math.PI * 95;

btnStart.addEventListener('click', () => {
    clearInterval(interval);
    interval = setInterval(startTimer, 10);
    launchConfetti();
});

btnStop.addEventListener('click', () => {
    clearInterval(interval);
});

btnReset.addEventListener('click', () => {
    clearInterval(interval);
    tens = 0;
    seconds = 0;
    getSeconds.innerHTML = '00';
    getTens.innerHTML = '00';
    ringFill.style.strokeDashoffset = circumference;
});

function updateRing(){
    let progress = tens / 100;
    let offset = circumference * (1 - progress);
    ringFill.style.strokeDashoffset = offset;
}

function startTimer() {
    tens++;
    if (tens <= 9) {
        getTens.innerHTML = '0' + tens;
    }
    if (tens > 9) {
        getTens.innerHTML = tens;
    }
    if (tens > 99) {
        seconds++;
        getSeconds.innerHTML = seconds <= 9 ? '0' + seconds : seconds;
        tens = 0;
        getTens.innerHTML = '00';
    }
    updateRing();
}


