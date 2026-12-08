const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
let index = 0;

function showSlide(number) {
  if (number < 0) {
    number = slides.length - 1;
  }
  if (number >= slides.length) {
    number = 0;
  }

  index = number;
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

document.querySelector(".next").addEventListener("click", () => {
  showSlide(index + 1);
});

document.querySelector(".prev").addEventListener("click", () => {
  showSlide(index - 1);
});

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    showSlide(i);
  });
});
