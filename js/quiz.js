const quizBox = document.querySelector(".quiz__box");
const divBtnStart = document.querySelector(".quiz__start");
const btnStart = document.querySelector(".quiz__button");
const quizContainer = document.querySelector(".quiz__container");
const timer = document.querySelector(".quiz__timer");
const numberQuestion = document.querySelector(".quiz__question-number span");
const question = document.querySelector(".quiz__question");
const progressBar = document.querySelector(".quiz__progress-bar");
const alternatives = document.querySelectorAll(".quiz__answer");
const quizBoxAnswer = document.querySelectorAll(".quiz__box-option");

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
let validAnswer;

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
  let arrAuxJson = [...data[atual].answers];

  for (let i = arrAuxJson.length - 1; i >= 1; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    let aux = arrAuxJson[i];
    arrAuxJson[i] = arrAuxJson[j];
    arrAuxJson[j] = aux;
  }

  arrAuxJson.forEach((value, index) => {
    alternatives[index].textContent = value;
  });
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
      wrongAnswer(data[atual].answers[data[atual].correctAnswer]);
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
    let percentage;

    if (scoreCorrectAnswers < 5) {
      badMessage.classList.remove("is-hidden");
      percentage = badMessage.querySelector(".quiz__percentage");
      percentage.textContent = `${(scoreCorrectAnswers / data.length) * 100}% 😞`;
    } else if (scoreCorrectAnswers >= 5 && scoreCorrectAnswers < 8) {
      goodMessage.classList.remove("is-hidden");
      percentage = goodMessage.querySelector(".quiz__percentage");
      percentage.textContent = `${(scoreCorrectAnswers / data.length) * 100}% 🙂`;
    } else {
      excellentMessage.classList.remove("is-hidden");
      percentage = excellentMessage.querySelector(".quiz__percentage");
      percentage.textContent = `${(scoreCorrectAnswers / data.length) * 100}% 😁`;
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
  validAnswer = true;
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
      validAnswer = false;
      loadElements(atual, data);
    }
  }, 1000);
};

const wrongAnswer = (textCorrectAnswer) => {
  validAnswer = true;
  clearInterval(interval);
  clearInterval(timeSkip);
  timeLoading = 2;

  scoreWrongAnswers++;

  alternatives.forEach((obj) => {
    backgroundCard = obj.closest(".quiz__box-option");
    obj.textContent === textCorrectAnswer
      ? (backgroundCard.style.background = "#9ed69e")
      : (backgroundCard.style.background = "#e4abab");
  });

  timeSkip = setInterval(() => {
    timeLoading--;
    if (timeLoading === 0) {
      clearInterval(timeSkip);

      alternatives.forEach((obj) => {
        backgroundCard = obj.closest(".quiz__box-option");
        backgroundCard.style.background = "";
      });

      validAnswer = false;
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

quizBoxAnswer.forEach((box) => {
  box.addEventListener("click", () => {
    if (validAnswer === true) {
      return;
    }

    if (
      box.lastElementChild.textContent ===
      data[atual].answers[data[atual].correctAnswer]
    ) {
      nextQuestion(box);
    } else {
      wrongAnswer(data[atual].answers[data[atual].correctAnswer]);
    }
  });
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
