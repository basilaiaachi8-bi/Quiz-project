const questions = [
  {
    question: "ვინ მოიგო 2016 წლის NBA ჩემპიონატი?",
    options: [
      "Golden State Warriors",
      "Cleveland Cavaliers",
      "San Antonio Spurs",
      "Miami Heat",
    ],
    answer: "Cleveland Cavaliers",
  },
  {
    question: "ვინ გახდა 2008 წლის NBA ფინალის MVP?",
    options: ["Kobe Bryant", "Kevin Garnett", "Paul Pierce", "Ray Allen"],
    answer: "Paul Pierce",
  },
  {
    question: "რომელმა გუნდმა აირჩია LeBron James 2003 წლის დრაფტზე?",
    options: [
      "Cleveland Cavaliers",
      "Detroit Pistons",
      "Denver Nuggets",
      "Miami Heat",
    ],
    answer: "Cleveland Cavaliers",
  },
  {
    question: "ვინ არის NBA ისტორიაში ყველაზე მეტი სამქულიანის ჩამგდები?",
    options: ["Ray Allen", "Stephen Curry", "James Harden", "Klay Thompson"],
    answer: "Stephen Curry",
  },
  {
    question: "რომელმა გუნდმა მოიგო NBA ჩემპიონატი 2019 წელს?",
    options: [
      "Toronto Raptors",
      "Golden State Warriors",
      "Los Angeles Lakers",
      "Boston Celtics",
    ],
    answer: "Toronto Raptors",
  },
  {
    question: "ვინ მოიგო NBA MVP 2014 წელს?",
    options: ["Kevin Durant", "LeBron James", "Derrick Rose", "Chris Paul"],
    answer: "Kevin Durant",
  },
  {
    question: "რომელმა მოთამაშემ ჩააგდო 81 ქულა ერთ თამაშში 2006 წელს?",
    options: ["Kobe Bryant", "Allen Iverson", "Tracy McGrady", "LeBron James"],
    answer: "Kobe Bryant",
  },
  {
    question: "ვინ გახდა NBA MVP 2011 წელს?",
    options: ["LeBron James", "Derrick Rose", "Kobe Bryant", "Dwight Howard"],
    answer: "Derrick Rose",
  },
  {
    question: "რომელმა გუნდმა მოიგო 2020 წლის NBA ჩემპიონატი?",
    options: [
      "Miami Heat",
      "Los Angeles Lakers",
      "Denver Nuggets",
      "Boston Celtics",
    ],
    answer: "Los Angeles Lakers",
  },
  {
    question: "ვინ გახდა 2023 წლის NBA ჩემპიონი?",
    options: [
      "Denver Nuggets",
      "Miami Heat",
      "Golden State Warriors",
      "Milwaukee Bucks",
    ],
    answer: "Denver Nuggets",
  },
];

const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options");
const nextButton = document.getElementById("next-btn");
const scoreText = document.getElementById("score-text");

let currentQuestionIndex = 0;
let score = 0;
let selectedOptionText = null;
let isChecking = false;

function triggerFadeInAnimation() {
  questionElement.classList.remove("fade-in");
  optionsContainer.classList.remove("fade-in");

  void questionElement.offsetWidth;
  void optionsContainer.offsetWidth;

  questionElement.classList.add("fade-in");
  optionsContainer.classList.add("fade-in");
}

function loadQuestion() {
  optionsContainer.innerHTML = "";
  selectedOptionText = null;
  nextButton.disabled = true;
  nextButton.textContent = "Check Answer";
  isChecking = false;

  const currentQuestion = questions[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question;

  currentQuestion.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.classList.add("option-btn");
    button.textContent = option;

    button.style.animationDelay = `${index * 0.1}s`;

    optionsContainer.appendChild(button);
  });

  triggerFadeInAnimation();
}

optionsContainer.addEventListener("click", function (event) {
  if (isChecking) return;

  if (event.target.classList.contains("option-btn")) {
    const allButtons = optionsContainer.querySelectorAll(".option-btn");
    allButtons.forEach((btn) => btn.classList.remove("selected"));

    event.target.classList.add("selected");
    selectedOptionText = event.target.textContent;
    nextButton.disabled = false;
  }
});

nextButton.addEventListener("click", function () {
  const correctAnswer = questions[currentQuestionIndex].answer;
  const allButtons = optionsContainer.querySelectorAll(".option-btn");

  if (!isChecking) {
    allButtons.forEach((btn) => {
      btn.disabled = true;
      btn.style.animationDelay = "0s";

      if (btn.textContent === correctAnswer) {
        btn.classList.add("correct", "pop");
      }

      if (
        btn.textContent === selectedOptionText &&
        selectedOptionText !== correctAnswer
      ) {
        btn.classList.add("wrong", "shake");
      }
    });

    if (selectedOptionText === correctAnswer) {
      score++;
      scoreText.textContent = `Score: ${score}`;
    }

    isChecking = true;
    nextButton.textContent = "Continue";
  } else {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
      loadQuestion();
    } else {
      triggerFadeInAnimation();
      questionElement.textContent = `Quiz Completed! 🏆`;
      optionsContainer.innerHTML = `<p style="font-size: 20px; font-weight: bold; color: #1f2937; margin-bottom: 20px;">შენი საბოლოო შედეგია: <span style="color: #3b82f6;">${score}</span> / ${questions.length}</p>`;
      nextButton.style.display = "none";
      scoreText.style.display = "none";
    }
  }
});

loadQuestion();
