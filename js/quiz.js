// const initialScreen = document.querySelector("");
const btnStart = document.querySelector(".quiz__button");
const quizContainer = document.querySelector(".quiz__container");
const timer = document.querySelector(".quiz__timer");

const numberQuestion = document.querySelector(".quiz__question-number span");
const question = document.querySelector(".quiz__question");
const progressBar = document.querySelector(".quiz__progress-bar");
const sectionCards = document.querySelector(".quiz__options");
const cardOption = document.querySelectorAll(".quiz__box-option");
const answer = document.querySelector(".quiz__answer");
const result = document.querySelector(".quiz__results");
const button = result.querySelector(".quiz__restart");

// Functions
const formatStopWatch = (seconds) => {
  if(seconds >= 10) {
    return `00:${seconds}`;
  } else {
    return `00:0${seconds}`;
  }
}

btnStart.addEventListener("click", () => {
  const initialScreen = document.querySelector(".quiz__start");
  initialScreen.classList.add("is-hidden");
  quizContainer.classList.remove("is-hidden");

  let seconds = 30;
  timer.textContent = formatStopWatch(seconds);

  const Interval = setInterval(() => {
    seconds--;
    timer.textContent = formatStopWatch(seconds);;
    
    if (seconds === 0) clearInterval(Interval);
  }, 1000);
});
