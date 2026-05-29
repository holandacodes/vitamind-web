let minutes = 25;
let seconds = 0;

let interval;

const minutesDisplay =
document.getElementById("minutes");

const secondsDisplay =
document.getElementById("seconds");

function updateTimer(){

    minutesDisplay.innerHTML =
    String(minutes).padStart(2,"0");

    secondsDisplay.innerHTML =
    String(seconds).padStart(2,"0");

}

function startTimer(){

    clearInterval(interval);

    interval = setInterval(() => {

        if(seconds === 0){

            if(minutes === 0){

                clearInterval(interval);

                alert("Pomodoro finalizado!");

                return;

            }

            minutes--;

            seconds = 59;

        } else {

            seconds--;

        }

        updateTimer();

    },1000);

}

function pauseTimer(){

    clearInterval(interval);

}

function resetTimer(){

    clearInterval(interval);

    minutes = 25;
    seconds = 0;

    updateTimer();

}

updateTimer();