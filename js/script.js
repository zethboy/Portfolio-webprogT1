
/* carousel functionality */
const track = document.querySelector('.carousel-track');
const slides = document.querySelectorAll(".carousel-track a");
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

let index = 0;

function updateSlide(){
  track.style.transform = `translateX(-${index * 100}%)`;
}

nextBtn.addEventListener("click", () => {
  index++;
  if(index >= slides.length) index = 0;
  updateSlide();
});

prevBtn.addEventListener("click", () => {
  index--;
  if(index < 0) index = slides.length -1;
  updateSlide();
});