// Quiz questions array
const quizQuestions = [
  { question: "What is the capital of France?", answer: "Paris" },
  { question: "Which planet is known as the Red Planet?", answer: "Mars" },
  { question: "What is 5 + 7?", answer: "12" },
  { question: "Which language adds interactivity to web pages?", answer: "JavaScript" },
  { question: "Which HTML tag is used for the largest heading?", answer: "h1" }
];

// Function to run the quiz
function runQuiz() {
  let score = 0; // Initialize score

  for (let i = 0; i < quizQuestions.length; i++) {
    // Take user input (prompt returns null if Cancel is pressed)
    const response = prompt(`Q${i + 1}. ${quizQuestions[i].question}`);
    const userAnswer = (response || "").toLowerCase().trim();
    const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    // Check answer (case-insensitive and trimmed)
    if (userAnswer === correctAnswer) {
      alert("Correct!");
      score++;
    } else {
      alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

  // Show final score
  alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}`);

}

runQuiz();