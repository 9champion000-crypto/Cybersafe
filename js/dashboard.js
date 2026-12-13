// CYBERSAFE DASHBOARD

document.addEventListener("DOMContentLoaded", function () {

    // Get saved learning progress
    let completedLessons = JSON.parse(
        localStorage.getItem("completedLessons")
    ) || [];

    let quizzesAttempted = Number(
        localStorage.getItem("quizzesAttempted")
    ) || 0;

    let latestScore = Number(
        localStorage.getItem("latestScore")
    ) || 0;

    // Display dashboard statistics
    document.getElementById("totalLessons").textContent = 3;

    document.getElementById("completedLessons").textContent =
        completedLessons.length;

    document.getElementById("quizzesAttempted").textContent =
        quizzesAttempted;

    // Calculate learning progress
    let progress = Math.round(
        (completedLessons.length / 3) * 100
    );

    document.getElementById("progressPercentage").textContent =
        progress + "%";

    document.getElementById("progressBar").style.width =
        progress + "%";

    // Display progress message
    let message;

    if (progress === 100) {
        message = "Excellent! You have completed all available lessons.";
    } else if (progress > 0) {
        message = "Great progress! Keep learning.";
    } else {
        message = "Start your first lesson to begin your journey!";
    }

    document.getElementById("progressMessage").textContent = message;
   
    document.getElementById("latestScore").textContent =
    latestScore + "/5";

    // Display latest quiz score in console for now
    console.log("Latest quiz score:", latestScore);

    console.log("CyberSafe dashboard loaded successfully!");

});