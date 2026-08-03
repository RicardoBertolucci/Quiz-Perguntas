const quizBox = document.querySelector(".quiz__box");
const divBtnStart = document.querySelector(".quiz__start");
const btnStart = document.querySelector(".quiz__button");
const quizContainer = document.querySelector(".quiz__container");
const timer = document.querySelector(".quiz__timer");
const numberQuestion = document.querySelector(".quiz__question-number span");
const question = document.querySelector(".quiz__question");
const progressBar = document.querySelector(".quiz__progress-bar");
const answers = document.querySelectorAll(".quiz__answer");
const quizOptions = document.querySelector(".quiz__options");

// Resultados
const results = document.querySelector(".quiz__results");
const resultsCorrect = document.querySelector(".quiz__correct-answer");
const resultsWrong = document.querySelector(".quiz__wrong-answer");
const badMessage = document.querySelector(".quiz__message--bad");
const goodMessage = document.querySelector(".quiz__message--good");
const excellentMessage = document.querySelector(".quiz__message--excellent");
const btnRestart = document.querySelector(".quiz__restart");

let timeSkip;
let timeLoading;
let atual = 0;
let data;
let seconds;
let interval;
let backgroundCard;

let scoreCorrectAnswers = 0;
let scoreWrongAnswers = 0;

// Functions
const showQuestionNumber = (atual) => {
  numberQuestion.textContent = atual + 1;
};

const showQuestion = (data, atual) => {
  question.textContent = data[atual].question;
};

const showAlternatives = (data, atual) => {
  for (let i = 0; i < data[atual].answers.length; i++) {
    answers[i].textContent = data[atual].answers[i];
  }
};

const updateBar = (atual) => {
  progressBar.style.setProperty("--progress", (atual + 1) * 10 + "%");
};

const formatStopwatch = (seconds) => {
  if (seconds >= 10) {
    return `00:${seconds}`;
  } else {
    return `00:0${seconds}`;
  }
};

const startStopwatch = () => {
  clearInterval(interval);

  seconds = 30;

  timer.textContent = formatStopwatch(seconds);

  interval = setInterval(() => {
    seconds--;
    timer.textContent = formatStopwatch(seconds);
    if (seconds === 0) {
      timer.classList.remove("quiz__timer--blink");
      clearInterval(interval);
      wrongAnswer(Number(data[atual].correctAnswer));
    }

    if (seconds <= 5 && seconds > 0) {
      timer.classList.add("quiz__timer--blink");
    }
  }, 1000);
};

const loadElements = (atual, data) => {
  if (atual === data.length) {
    resultsCorrect.textContent = scoreCorrectAnswers;
    resultsWrong.textContent = scoreWrongAnswers;

    if (scoreCorrectAnswers < 5) {
      badMessage.classList.remove("is-hidden");
    } else if (scoreCorrectAnswers > 5 && scoreCorrectAnswers < 8) {
      goodMessage.classList.remove("is-hidden");
    } else {
      excellentMessage.classList.remove("is-hidden");
    }

    quizBox.classList.add("is-hidden");
    results.classList.remove("is-hidden");
    return;
  }

  showQuestionNumber(atual);
  showQuestion(data, atual);
  showAlternatives(data, atual);
  updateBar(atual);
  startStopwatch();
};

const loadingQuiz = (data, atual) => {
  divBtnStart.classList.add("is-hidden");
  quizContainer.classList.remove("is-hidden");

  loadElements(atual, data);
};

const nextQuestion = (selected) => {
  clearInterval(interval);
  clearInterval(timeSkip);
  timeLoading = 2;

  selected.style.background = "#88d888";
  scoreCorrectAnswers++;
  timeSkip = setInterval(() => {
    timeLoading--;
    if (timeLoading === 0) {
      clearInterval(timeSkip);
      selected.style.background = "";
      atual++;
      loadElements(atual, data);
    }
  }, 1000);
};

const wrongAnswer = (indexCorrectAnswer) => {
  clearInterval(interval);
  clearInterval(timeSkip);
  timeLoading = 2;

  scoreWrongAnswers++;

  answers.forEach((obj, index) => {
    backgroundCard = obj.closest(".quiz__box-option");
    index === indexCorrectAnswer
      ? (backgroundCard.style.background = "#9ed69e")
      : (backgroundCard.style.background = "#e4abab");
  });

  timeSkip = setInterval(() => {
    timeLoading--;
    if (timeLoading === 0) {
      clearInterval(timeSkip);

      answers.forEach((obj, index) => {
        backgroundCard = obj.closest(".quiz__box-option");
        backgroundCard.style.background = "";
      });

      atual++;
      loadElements(atual, data);
    }
  }, 1000);
};

btnStart.addEventListener("click", async () => {
  btnStart.disabled = true;

  try {
    const response = await fetch("../data/perguntas.json");
    data = await response.json();
    loadingQuiz(data, atual);
  } catch (error) {
    console.log("Erro: ", error);
  } finally {
    btnStart.disabled = false;
  }
});

quizOptions.addEventListener("click", (e) => {
  const value = e.target;
  const answer = value.closest(".quiz__box-option");

  if (seconds !== 0) {
    const arr = Array.from(answers);

    if (data[atual].correctAnswer) {
      for (let i = 0; i < data[atual].answers.length; i++) {
        if (answer.lastElementChild.textContent === arr[i].textContent) {
          if (i === Number(data[atual].correctAnswer)) {
            nextQuestion(answer);
          } else {
            wrongAnswer(Number(data[atual].correctAnswer));
          }
        }
      }
    }
  }
});

btnRestart.addEventListener("click", () => {
  atual = 0;
  scoreCorrectAnswers = 0;
  scoreWrongAnswers = 0;

  if (!badMessage.classList.contains("is-hidden")) {
    badMessage.classList.add("is-hidden");
  } else if (!goodMessage.classList.contains("is-hidden")) {
    goodMessage.classList.add("is-hidden");
  } else {
    excellentMessage.classList.add("is-hidden");
  }

  results.classList.add("is-hidden");
  quizBox.classList.remove("is-hidden");
  loadingQuiz(data, atual);
});
