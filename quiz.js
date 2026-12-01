const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Which language is used for web development?",
        answer: "javascript"
    },
    {
        question: "How many days are there in a week?",
        answer: "7"
    }
];

function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(quizQuestions[i].question);

        userAnswer = userAnswer.toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {
            alert("Correct!");
            score++;
        } else {
            alert("Wrong! The correct answer is " + quizQuestions[i].answer);
        }
    }

    alert("Quiz over! Your score is " + score + " out of " + quizQuestions.length);
}

runQuiz();