"use strict";

const yearElement = document.querySelector("[data-current-year]");
const year = String(new Date().getFullYear());
yearElement.dateTime = year;
yearElement.textContent = year;

const carousel = document.querySelector("[data-carousel]");
const slides = Array.from(carousel.querySelectorAll("[data-slide]"));
const controls = carousel.querySelector("[data-carousel-controls]");
const count = carousel.querySelector("[data-carousel-count]");
const status = carousel.querySelector("[data-carousel-status]");
let currentIndex = 0;

function updateCount() {
  const current = String(currentIndex + 1).padStart(2, "0");
  const total = String(slides.length).padStart(2, "0");
  count.textContent = `${current} / ${total}`;
}

function moveSlide(step) {
  const previousSlide = slides[currentIndex];
  previousSlide.hidden = true;
  previousSlide.classList.remove("carousel__slide--entering");

  currentIndex = (currentIndex + step + slides.length) % slides.length;
  const currentSlide = slides[currentIndex];
  currentSlide.hidden = false;
  currentSlide.classList.add("carousel__slide--entering");

  updateCount();
  const title = currentSlide.querySelector(".carousel__project").textContent.trim();
  status.textContent = `Proyecto ${currentIndex + 1} de ${slides.length}. ${title}`;
}

updateCount();
count.hidden = false;
controls.hidden = false;

controls.addEventListener("click", (event) => {
  const button = event.target.closest("[data-carousel-step]");
  if (button) moveSlide(Number(button.dataset.carouselStep));
});

controls.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  moveSlide(event.key === "ArrowLeft" ? -1 : 1);
});
