// CYBERSAFE LESSON PROGRESS TRACKING

function markCompleted(lesson) {

    let completedLessons = JSON.parse(
        localStorage.getItem("completedLessons")
    ) || [];

    if (!completedLessons.includes(lesson)) {

        completedLessons.push(lesson);

        localStorage.setItem(
            "completedLessons",
            JSON.stringify(completedLessons)
        );

        alert("Lesson marked as completed!");

    } else {

        alert("You have already completed this lesson.");

    }

}