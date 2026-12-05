
const questionBank = [
  {
    category: "General Knowledge",
    q: "Which is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
    answer: 2,
    explanation: "The Pacific Ocean is the largest and deepest ocean on Earth."
  },
  {
    category: "General Knowledge",
    q: "What is the capital city of Japan?",
    options: ["Seoul", "Tokyo", "Beijing", "Bangkok"],
    answer: 1,
    explanation: "Tokyo is the capital of Japan."
  },
  {
    category: "Computer Science",
    q: "What does CPU stand for?",
    options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing User"],
    answer: 0,
    explanation: "CPU stands for Central Processing Unit, the main processor of a computer."
  },
  {
    category: "Computer Science",
    q: "Which language is primarily used to structure web pages?",
    options: ["Python", "HTML", "SQL", "C"],
    answer: 1,
    explanation: "HTML structures the content of web pages."
  },
  {
    category: "Mathematics",
    q: "What is 12 × 8?",
    options: ["86", "92", "96", "108"],
    answer: 2,
    explanation: "12 multiplied by 8 equals 96."
  },
  {
    category: "Mathematics",
    q: "What is the square root of 144?",
    options: ["10", "11", "12", "14"],
    answer: 2,
    explanation: "12 × 12 = 144, so the square root is 12."
  },
  {
    category: "English",
    q: "Which word is a synonym of 'happy'?",
    options: ["Angry", "Joyful", "Tired", "Nervous"],
    answer: 1,
    explanation: "Joyful means feeling or expressing great happiness."
  },
  {
    category: "English",
    q: "Choose the correctly spelled word.",
    options: ["Beautifull", "Beutiful", "Beautiful", "Beautyfull"],
    answer: 2,
    explanation: "Beautiful is the correct spelling."
  },
  {
    category: "Science",
    q: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Mercury"],
    answer: 1,
    explanation: "Mars appears reddish because of iron minerals in its soil."
  },
  {
    category: "Science",
    q: "What gas do plants absorb during photosynthesis?",
    options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
    answer: 2,
    explanation: "Plants absorb carbon dioxide during photosynthesis."
  },
  {
    category: "General Knowledge",
    q: "How many days are there in a leap year?",
    options: ["364", "365", "366", "367"],
    answer: 2,
    explanation: "A leap year has 366 days."
  },
  {
    category: "Computer Science",
    q: "Which of these is an example of an operating system?",
    options: ["Google Chrome", "Windows", "HTML", "Microsoft Word"],
    answer: 1,
    explanation: "Windows is an operating system."
  },
  {
    category: "Mathematics",
    q: "What is the value of 7²?",
    options: ["14", "42", "49", "56"],
    answer: 2,
    explanation: "7 squared means 7 × 7, which equals 49."
  },
  {
    category: "English",
    q: "What is the plural form of 'child'?",
    options: ["Childs", "Childes", "Children", "Childrens"],
    answer: 2,
    explanation: "The irregular plural of child is children."
  },
  {
    category: "Science",
    q: "What is the chemical symbol for water?",
    options: ["CO₂", "O₂", "H₂O", "NaCl"],
    answer: 2,
    explanation: "A water molecule contains two hydrogen atoms and one oxygen atom."
  },
  {
    category: "General Knowledge",
    q: "Which is the national animal of India?",
    options: ["Lion", "Bengal tiger", "Elephant", "Leopard"],
    answer: 1,
    explanation: "The Bengal tiger is the national animal of India."
  },
  {
    category: "Computer Science",
    q: "What does URL stand for?",
    options: ["Uniform Resource Locator", "Universal Record Link", "United Resource Language", "Uniform Read Line"],
    answer: 0,
    explanation: "URL stands for Uniform Resource Locator."
  },
  {
    category: "Mathematics",
    q: "What is the average of 4, 6 and 8?",
    options: ["5", "6", "7", "8"],
    answer: 1,
    explanation: "(4 + 6 + 8) ÷ 3 = 6."
  },
  {
    category: "English",
    q: "Which punctuation mark ends a direct question?",
    options: ["Full stop", "Comma", "Question mark", "Colon"],
    answer: 2,
    explanation: "A question mark is used at the end of a direct question."
  },
  {
    category: "Science",
    q: "At what temperature does pure water freeze at standard atmospheric pressure?",
    options: ["0°C", "10°C", "32°C", "100°C"],
    answer: 0,
    explanation: "Pure water freezes at 0°C at standard atmospheric pressure."
  }
];

const $ = id => document.getElementById(id);

const screens = [
  "welcome-screen",
  "quiz-screen",
  "result-screen",
  "review-screen"
];

let questions = [];
let answers = [];
let current = 0;
let secondsLeft = 900;
let timerId = null;
let finished = false;

function showScreen(id) {
  screens.forEach(screen => {
    $(screen).classList.toggle("hidden", screen !== id);
  });
}

function shuffle(items) {
  const copy = [...items];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}

// Start Quiz
function startQuiz() {
  const category = $("category-select").value;

  const pool = category === "All"
    ? questionBank
    : questionBank.filter(item => item.category === category);

  questions = shuffle(pool).slice(0, 10);

  answers = Array(questions.length).fill(null);
  current = 0;
  secondsLeft = 900;
  finished = false;

  $("category-label").textContent =
    category === "All" ? "ALL CATEGORIES" : category.toUpperCase();

  showScreen("quiz-screen");

  renderQuestion();
  updateTimer();

  clearInterval(timerId);

  timerId = setInterval(() => {
    secondsLeft--;
    updateTimer();

    if (secondsLeft <= 0) {
      finishQuiz(true);
    }
  }, 1000);
}

// Countdown Timer
function updateTimer() {
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  $("time-text").textContent =
    `${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`;

  $("timer").classList.toggle("warning", secondsLeft <= 60);
}

// Display Question
function renderQuestion() {
  const item = questions[current];

  $("progress-label").textContent =
    `Question ${current + 1} of ${questions.length}`;

  $("progress-percent").textContent =
    `${Math.round(((current + 1) / questions.length) * 100)}%`;

  $("progress-fill").style.width =
    `${((current + 1) / questions.length) * 100}%`;

  $("question-number").textContent =
    `QUESTION ${String(current + 1).padStart(2,"0")}`;

  $("question-text").textContent = item.q;

  $("options-list").innerHTML = "";

  item.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className =
      `option${answers[current] === index ? " selected" : ""}`;

    button.setAttribute(
      "aria-pressed",
      answers[current] === index ? "true" : "false"
    );

    const letter = document.createElement("span");
    letter.className = "option-letter";
    letter.textContent = String.fromCharCode(65 + index);

    const label = document.createElement("span");
    label.className = "option-text";
    label.textContent = option;

    button.append(letter, label);

    button.addEventListener("click", () => {
      if (finished) return;

      answers[current] = index;
      renderQuestion();
    });

    $("options-list").appendChild(button);
  });

  $("prev-btn").disabled = current === 0;
  $("prev-btn").style.opacity = current === 0 ? ".45" : "1";

  $("next-btn").classList.toggle(
    "hidden",
    current === questions.length - 1
  );

  $("submit-btn").classList.toggle(
    "hidden",
    current !== questions.length - 1
  );

  $("answered-count").textContent =
    `${answers.filter(a => a !== null).length} answered`;
}

// Calculate Result
function finishQuiz(timeUp = false) {
  if (finished) return;

  finished = true;
  clearInterval(timerId);

  const correct = questions.reduce(
    (sum, q, i) => sum + (answers[i] === q.answer ? 1 : 0),
    0
  );

  const total = questions.length;
  const wrong = total - correct;
  const percentage = Math.round((correct / total) * 100);

  $("total-stat").textContent = total;
  $("correct-stat").textContent = correct;
  $("wrong-stat").textContent = wrong;
  $("marks-stat").textContent = `${correct} / ${total}`;
  $("score-percent").textContent = `${percentage}%`;

  $("result-message").textContent = timeUp
    ? "Time is up!"
    : percentage >= 80
      ? "Excellent work!"
      : percentage >= 50
        ? "Good effort!"
        : "Keep practising!";

  $("result-copy").textContent = timeUp
    ? "Your time ended. Here is your result."
    : "Here is how you performed.";

  showScreen("result-screen");
}

// Review Answers
function renderReview() {
  $("review-list").innerHTML = "";

  questions.forEach((q, i) => {
    const item = document.createElement("article");
    item.className = "review-item";

    const heading = document.createElement("h3");
    heading.textContent = `${i + 1}. ${q.q}`;

    const your = document.createElement("p");
    your.className =
      `review-answer ${answers[i] === q.answer ? "correct" : "incorrect"}`;

    your.textContent =
      `Your answer: ${answers[i] === null ? "Not answered" : q.options[answers[i]]}`;

    const correct = document.createElement("p");
    correct.className = "review-answer correct";
    correct.textContent = `Correct answer: ${q.options[q.answer]}`;

    const explanation = document.createElement("p");
    explanation.className = "explanation";
    explanation.textContent = q.explanation;

    item.append(heading, your, correct, explanation);

    $("review-list").appendChild(item);
  });
}

// Button Events
$("start-btn").addEventListener("click", startQuiz);

$("prev-btn").addEventListener("click", () => {
  if (current > 0) {
    current--;
    renderQuestion();
  }
});

$("next-btn").addEventListener("click", () => {
  if (current < questions.length - 1) {
    current++;
    renderQuestion();
  }
});

$("submit-btn").addEventListener("click", () => {
  finishQuiz(false);
});

$("review-btn").addEventListener("click", () => {
  renderReview();
  showScreen("review-screen");
});

$("back-results-btn").addEventListener("click", () => {
  showScreen("result-screen");
});

$("restart-btn").addEventListener("click", startQuiz);

$("review-restart-btn").addEventListener("click", startQuiz);
