
// Array of questions and answers

const quizQuestions = [
    {
        question: "What is the capital of India?",
        answer: "New Delhi"
    },
    {
        question: "How many days are there in a week?",
        answer: "7"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "Mars"
    },
    {
        question: "What is 5 + 5?",
        answer: "10"
    },
    {
        question: "Which language is used to style web pages?",
        answer: "CSS"
    }
];

// Function to run the quiz

function runQuiz() {

    let score = 0;

    alert("Welcome to the Quiz Game!");

    // Loop through all questions

    for (let i = 0; i < quizQuestions.length; i++) {

        let userAnswer = prompt(
            "Question " + (i + 1) + ": " +
            quizQuestions[i].question
        );

        // Handle cancelled input

        if (userAnswer === null) {
            userAnswer = "";
        }

        // Normalize the answer

        userAnswer = userAnswer.toLowerCase().trim();

        let correctAnswer = quizQuestions[i].answer
            .toLowerCase().trim();

        // Check the answer

        if (userAnswer === correctAnswer) {

            score++;

            alert("Correct Answer!");

        } else {

            alert(
                "Wrong Answer! Correct answer is: " +
                quizQuestions[i].answer
            );
        }
    }

    // Display final score

    alert(
        "Quiz Completed!\nYour Score: " +
        score + " / " + quizQuestions.length
    );

    console.log("Final Score: " + score + "/5");

    if (score === quizQuestions.length) {
        alert("Excellent! Perfect Score.");
    } else if (score >= 3) {
        alert("Good Job!");
    } else {
        alert("Keep Practicing!");
    }
}