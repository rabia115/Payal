document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const themeBtn = document.getElementById("themeBtn");

    // Array of colors you want to cycle through
    const colors = ["#ffffff", "#f0e6f6", "#e6f7ff", "#fff5e6", "#f6ffe6"];
    let currentIndex = 0;

    themeBtn.addEventListener("click", () => {
        // Set the body background to the next color
        body.style.backgroundColor = colors[currentIndex];

        // Move to the next color for next click
        currentIndex = (currentIndex + 1) % colors.length;
    });
});