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

// Theme toggle functionality
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Check localStorage for theme preference
const currentTheme = localStorage.getItem('theme') || 'dark';
body.classList.add(currentTheme);
themeToggle.textContent = currentTheme === 'dark' ? '🌙' : '☀️';

themeToggle.addEventListener('click', () => {
  const newTheme = body.classList.contains('dark') ? 'light' : 'dark';
  body.classList.remove('dark', 'light');
  body.classList.add(newTheme);
  localStorage.setItem('theme', newTheme);
  themeToggle.textContent = newTheme === 'dark' ? '🌙' : '☀️';
});

// Language toggle functionality
const langToggle = document.getElementById('lang-toggle');
const textElements = document.querySelectorAll('[data-en], [data-id]');

// Check localStorage for language preference
const currentLang = localStorage.getItem('language') || 'en';
// set initial toggle label
langToggle.textContent = currentLang.toUpperCase();
applyLanguage(currentLang);

langToggle.addEventListener('click', () => {
  const newLang = langToggle.textContent === 'EN' ? 'ID' : 'EN';
  applyLanguage(newLang.toLowerCase());
  langToggle.textContent = newLang;
});

function applyLanguage(lang) {
  // select elements that carry text or placeholder data
  const elems = document.querySelectorAll('[data-en], [data-id], [data-en-placeholder], [data-id-placeholder]');
  elems.forEach(el => {
    // text content mapping
    if (el.dataset && el.dataset[lang]) {
      // preserve links inside buttons
      if (el.tagName === 'A' || el.tagName === 'P' || el.tagName === 'H1' || el.tagName === 'H2' || el.tagName === 'H3' || el.tagName === 'H5' || el.tagName === 'BUTTON' || el.tagName === 'DIV' || el.tagName === 'SPAN') {
        el.textContent = el.dataset[lang];
      } else {
        // for other elements, try to set innerText
        el.innerText = el.dataset[lang];
      }
    }
    // placeholder mapping for inputs / textareas
    const placeholderKey = lang + 'Placeholder';
    if (el.dataset && el.dataset[placeholderKey]) {
      if ('placeholder' in el) el.placeholder = el.dataset[placeholderKey];
    }
  });
  localStorage.setItem('language', lang);
}

// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const navbar = document.querySelector('.navbar');
if (navToggle && navbar) {
  navToggle.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // close nav when a nav link is clicked (use event delegation)
  navbar.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;
    if (navbar.classList.contains('open')) {
      navbar.classList.remove('open');
      if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}