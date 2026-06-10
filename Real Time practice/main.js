function updateBDTime() {
    const now = new Date();
    const options = {
        timeZone: "Asia/Dhaka",
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    };

    const bdTime = now.toLocaleString("bn-BD", options);

    document.getElementById("bdDateTime").innerText = bdTime;
}

// Initial call
updateBDTime();

// Update every second
setInterval(updateBDTime, 1000);