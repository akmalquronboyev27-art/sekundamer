// alert("Hello World");   


// prompt("Yoshingiz");

// confirm("Yoshingiz 18 dan kattami");

// function A() {
//     return "salom";
// }

// console.log(A());

// setTimeout(function() {
//     console.log("alik");
// }, 2000);

// console.log("a");

// let b = 0;
// setInterval(() => {
//     b++;
//     console.log(b);
// }, 1000);
// 1

// async function getData() {
//     try {
//         const res = await fetch("url");
//     } catch (e){
//         console.log(e);
//     }
// }






let startTime = 0;
let elapsedTime = 0;
let timerInterval;

const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');

function start() {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateTime, 10); // Har 10 millisekundda yangilanadi
    
    startBtn.style.display = 'none';
    pauseBtn.style.display = 'inline-block';
}

function pause() {
    clearInterval(timerInterval);
    elapsedTime = Date.now() - startTime;
    
    pauseBtn.style.display = 'none';
    startBtn.style.display = 'inline-block';
    startBtn.innerText = 'Resume'; // Davom ettirish
}

function reset() {
    clearInterval(timerInterval);
    startTime = 0;
    elapsedTime = 0;
    display.innerHTML = '00:00:00.<span class="ms-display">00</span>';
    
    pauseBtn.style.display = 'none';
    startBtn.style.display = 'inline-block';
    startBtn.innerText = 'Start';
}

function updateTime() {
    elapsedTime = Date.now() - startTime;

    let totalMilliseconds = elapsedTime;
    let hrs = Math.floor(totalMilliseconds / 3600000);
    let mins = Math.floor((totalMilliseconds % 3600000) / 60000);
    let secs = Math.floor((totalMilliseconds % 60000) / 1000);
    let ms = Math.floor((totalMilliseconds % 1000) / 10);

    // Raqamlar oldiga nollarni qo'shish (01, 02 va h.k.)
    hrs = String(hrs).padStart(2, '0');
    mins = String(mins).padStart(2, '0');
    secs = String(secs).padStart(2, '0');
    ms = String(ms).padStart(2, '0');

    display.innerHTML = `${hrs}:${mins}:${secs}.<span class="ms-display">${ms}</span>`;
}

