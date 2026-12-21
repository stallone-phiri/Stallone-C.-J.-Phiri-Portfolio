const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}


document.addEventListener('DOMContentLoaded', () => {

    const slider = document.querySelector('.impact-slider');

    if (!slider) return;

    const track = slider.querySelector('.impact-track');
    const slides = slider.querySelectorAll('.impact-slide');
    const nextBtn = document.querySelector('.next-slide');
    const prevBtn = document.querySelector('.prev-slide');
    const dotsContainer = document.querySelector('.slider-dots');

    let currentSlide = 0;
    let autoSlide;

    // Create navigation dots
    slides.forEach((slide, index) => {

        const dot = document.createElement('button');

        dot.classList.add('slider-dot');
        dot.setAttribute('aria-label', `Go to slide ${index + 1}`);

        dot.addEventListener('click', () => {
            showSlide(index);
            restartAutoSlide();
        });

        dotsContainer.appendChild(dot);

    });

    const dots = dotsContainer.querySelectorAll('.slider-dot');

    // Display selected slide
    function showSlide(index) {

        currentSlide = (index + slides.length) % slides.length;

        track.style.transform =
            `translateX(-${currentSlide * 100}%)`;

        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });

    }

    // Next slide
    nextBtn.addEventListener('click', () => {
        showSlide(currentSlide + 1);
        restartAutoSlide();
    });

    // Previous slide
    prevBtn.addEventListener('click', () => {
        showSlide(currentSlide - 1);
        restartAutoSlide();
    });

    // Automatic sliding
    function startAutoSlide() {

        autoSlide = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 5000);

    }

    function restartAutoSlide() {
        clearInterval(autoSlide);
        startAutoSlide();
    }

    // Pause when mouse enters slider
    slider.addEventListener('mouseenter', () => {
        clearInterval(autoSlide);
    });

    // Resume when mouse leaves slider
    slider.addEventListener('mouseleave', () => {
        restartAutoSlide();
    });

    // Initialise
    showSlide(0);
    startAutoSlide();

});

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
