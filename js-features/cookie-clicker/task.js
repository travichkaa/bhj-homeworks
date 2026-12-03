const cookie = document.getElementById('cookie');
const counter = document.getElementById('clicker__counter');
const speed = document.getElementById('clicker__speed');

let clickerCount = Number(counter.textContent);
let isBig = false;
let lastClickTime = Date.now();

cookie.onclick = function() {
    clickerCount++;
    counter.textContent = clickerCount;

    isBig = !isBig;

    if(isBig) {
        cookie.width = 220;
    } else {
        cookie.width = 200;
    }

    const currentTime = Date.now();
    const timeDifference = (currentTime - lastClickTime) / 1000;
    const clickSpeed = 1 / timeDifference;
    lastClickTime = currentTime;

    speed.textContent = clickSpeed.toFixed(2);
}