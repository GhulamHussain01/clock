function updateClock() {
    // 1. Aaj ka waqt (Current Time) nikalna
    var now = new Date();

    // 2. Ghante, Minute aur Second nikalna
    var hours = now.getHours();
    var minutes = now.getMinutes();
    var seconds = now.getSeconds();
    
    // 3. AM ya PM tay karna
    var ampm = "A.M.";
    if (hours >= 12) {
        ampm = "P.M.";
    }

    // 4. 24-hour format ko 12-hour mein badalna
    if (hours > 12) {
        hours = hours - 12;
    }
    if (hours == 0) {
        hours = 12;
    }

    // 5. Agar number 10 se chota hai, toh aage '0' lagana (e.g., 05)
    if (hours < 10) {
        hours = "0" + hours;
    }
    if (minutes < 10) {
        minutes = "0" + minutes;
    }
    if (seconds < 10) {
        seconds = "0" + seconds;
    }

    // 6. HTML ke andar numbers ko update karna
    document.querySelector(".hours").innerHTML = hours;
    document.querySelector(".minutes").innerHTML = minutes;
    document.querySelector(".seconds").innerHTML = seconds;
    document.querySelector(".ampm").innerHTML = ampm;
}

// 7. Har 1 second (1000 milliseconds) ke baad function ko chalana
setInterval(updateClock, 1000);

// 8. Page load hote hi clock ko ek baar turant chalana
updateClock();