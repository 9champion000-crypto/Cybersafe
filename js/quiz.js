// CYBERSAFE INTERACTIVE QUIZ

document.addEventListener("DOMContentLoaded", function () {

    // Get the quiz form and result area
    const quizForm = document.getElementById("quizForm");
    const quizResult = document.getElementById("quizResult");

    // Correct answers
    const correctAnswers = {
        q1: "b",
        q2: "c",
        q3: "b",
        q4: "c",
        q5: "a"
    };

    // Listen for quiz submission
    quizForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let score = 0;
        let unanswered = [];

        // Check each question
        for (let question in correctAnswers) {

            const selectedAnswer = document.querySelector(
                `input[name="${question}"]:checked`
            );

            if (!selectedAnswer) {
                unanswered.push(question);
            } else if (
                selectedAnswer.value === correctAnswers[question]
            ) {
                score++;
            }
        }

        // Require all questions to be answered
        if (unanswered.length > 0) {

            quizResult.innerHTML = `
                <h3>Please complete the quiz.</h3>
                <p>You still have ${unanswered.length} unanswered question(s).</p>
            `;

            quizResult.scrollIntoView({ behavior: "smooth" });
            return;
        }

        // Generate feedback
        let feedback;

        if (score === 5) {
            feedback = "Excellent! You're a CyberSafe champion!";
        } else if (score >= 3) {
            feedback = "Good job! You have a solid understanding of cybersecurity.";
        } else {
            feedback = "Keep learning! Review your lessons and try again.";
        }

        // Display results
        quizResult.innerHTML = `
            <h2>Quiz Completed!</h2>

            <h1>${score}/5</h1>

            <p>${feedback}</p>

            <button onclick="location.reload()" class="primary-button">
                Try Again
            </button>
        `;

        // Scroll to results
        quizResult.scrollIntoView({ behavior: "smooth" });

    // Save quiz results
let attempts = Number(
    localStorage.getItem("quizzesAttempted")
) || 0;

localStorage.setItem("quizzesAttempted", attempts + 1);

localStorage.setItem("latestScore", score);

console.log("Quiz completed. Score:", score);

    });

});