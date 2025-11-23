// Progress bar animation by scroll
// Select the section
let section = document.querySelector(".our-skills");
// Select the progress bar spans
let spans = document.querySelectorAll(".the-progress span");

// Countdown timer

// get todays date by Milliseconds
// 1000 Milliseconds = 1 sec
let countDownDate = new Date("Dec 31, 2025 23:59:59").getTime();

let counter = setInterval(() => {
  // get date now
  let dateNow = new Date().getTime();
  // Find the diff between todays date and the countdown date

  let dateDiff = countDownDate - dateNow;

  // Get time units
  let days = Math.floor(dateDiff / (1000 * 60 * 60 * 24));
  let hours = Math.floor((dateDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  let minutes = Math.floor((dateDiff % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((dateDiff % (1000 * 60)) / 1000);

  document.querySelector(".days").innerHTML = days < 10 ? `0${days}` : days;
  document.querySelector(".hours").innerHTML = hours < 10 ? `0${hours}` : hours;
  document.querySelector(".minutes").innerHTML =
    minutes < 10 ? `0${minutes}` : minutes;
  document.querySelector(".seconds").innerHTML =
    seconds < 10 ? `0${seconds}` : seconds;

  if (dateDiff <= 0) {
    clearInterval(counter);
  }
}, 1000);

// Scuffling the videos
let lisItems = document.querySelectorAll(".list li");
let previewImage = document.getElementById("preview-img");
let previewTitle = document.getElementById("previewTitle");

lisItems.forEach((item) => {
  item.addEventListener("click", function () {
    const newImgSrc = this.getAttribute("data-src");
    const newTitleText = this.getAttribute("data-title");

    if (previewImage && newImgSrc) {
      previewImage.src = newImgSrc;
    }
    if (previewTitle && newTitleText) {
      previewTitle.textContent = newTitleText;
    }
  });
});

// Update stats numbers

let statsSection = document.getElementById("stats");
let statsNum = document.querySelectorAll(".stats-number");
let started = false;

function startCount(el) {
  let goal = el.dataset.goal;
  let count = setInterval(() => {
    el.textContent++;
    if (el.textContent == goal) {
      clearInterval(count);
    }
  }, 2000 / goal);
}

window.onscroll = function () {
  if (window.scrollY >= statsSection.offsetTop - 200) {
    if (!started) {
      statsNum.forEach((num) => startCount(num));
    }
    started = true;
  }
  //Progress bar Animation function

  if (window.scrollY >= section.offsetTop - 200) {
    spans.forEach((span) => {
      span.style.width = span.dataset.width;
    });
  }
};
