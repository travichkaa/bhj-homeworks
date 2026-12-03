const formatTime = function(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const formattedHours = String(hours).padStart(2, '0');
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(seconds).padStart(2, '0');

    return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
}

let totalSeconds = 59;

const tick = function() {
    const timer = document.getElementById('timer');

    if(totalSeconds === 0) {
        clearInterval(intervalId);
        alert('Вы победили в конкурсе!');
        
        const download = document.getElementById('download');
        download.click();

        return;
    }

    totalSeconds--;

    const formattedTime = formatTime(totalSeconds);

    timer.textContent = formattedTime;
}

document.getElementById('timer').textContent = formatTime(totalSeconds);

const intervalId = setInterval(tick, 1000);