export const questions = [
  {
    question: "Which HTML tag is used to define an internal style sheet?",
    answers: [
      { answer: "<style>", correct: true },
      { answer: "<script>", correct: false },
      { answer: "<css>", correct: false },
      { answer: "<link>", correct: false },
    ],
  },
  {
    question: "What does the “alt” attribute in the <img> tag provide?",
    answers: [
      { answer: "Image format", correct: false },
      { answer: "Alternate image", correct: false },
      { answer: " Alternate text", correct: true },
      { answer: " Animation delay", correct: false },
    ],
  },
  {
    question: "Which HTML element is used to create a dropdown list?",
    answers: [
      { answer: "<input>", correct: false },
      { answer: "<ul>", correct: false },
      { answer: " <select>", correct: true },
      { answer: " <dropdown>", correct: false },
    ],
  },
  {
    question: "Which tag is used to create a table row?",
    answers: [
      { answer: "<th>", correct: false },
      { answer: "<tr>", correct: true },
      { answer: " <td>", correct: false },
      { answer: " <table>", correct: false },
    ],
  },
  {
    question: "What is the correct HTML for inserting a line break?",
    answers: [
      { answer: "<lb>", correct: false },
      { answer: "<break>", correct: false },
      { answer: "<br>", correct: true },
      { answer: "<lnbr>", correct: false },
    ],
  },
  {
    question: "Which HTML attribute is used to define inline styles?",
    answers: [
      { answer: "font", correct: false },
      { answer: "style", correct: true },
      { answer: "class", correct: false },
      { answer: "styles", correct: false },
    ],
  },
  {
    question: "What does <meta charset=”UTF-8″> specify?",
    answers: [
      { answer: "Font type", correct: false },
      { answer: " Language", correct: false },
      { answer: " Character encoding", correct: true },
      { answer: " Document title", correct: false },
    ],
  },
];

const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;
console.log(questions);

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];

  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach((answers) => {
    const button = document.createElement("button");
    button.innerText = answers.answer;
    button.classList.add("btn");
    answerButton.appendChild(button);
    if (answers.correct) {
      button.dataset.correct = answers.correct;
    }
    button.addEventListener("click", selectAnswer);
  });
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButton.firstChild) {
    answerButton.removeChild(answerButton.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }
  Array.from(answerButton.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}

function showCore() {
  resetState();
  questionElement.innerHTML = `Your Scored ${score} out of ${questions.length}`;
  nextButton.innerHTML = "play Again";
  nextButton.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showCore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});
startQuiz();
