
const quizQuestions = [
  { question: "What is the capital of France?", answer: "paris" },
  { question: "What is 2 + 2?", answer: "4" },
  { question: "What planet is known as the Red Planet?", answer: "mars" },
  { question: "Who wrote 'Hamlet'?", answer: "shakespeare" },
  { question: "What is the largest ocean on Earth?", answer: "pacific" }
];


function runQuiz() {
  let score = 0; 

 
  for (let i = 0; i < quizQuestions.length; i++) {
    let userAnswer = prompt(quizQuestions[i].question);

 
    if (userAnswer === null || userAnswer.trim() === "") {
      alert("You didn't enter an answer. Moving to the next question.");
      continue;
    }

  
    userAnswer = userAnswer.toLowerCase().trim();

 
    if (userAnswer === quizQuestions[i].answer) {
      alert("Correct!");
      score++;
    } else {
      alert(`Incorrect! The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

  alert(`Quiz complete! Your final score is ${score} out of ${quizQuestions.length}.`);
}


runQuiz();
