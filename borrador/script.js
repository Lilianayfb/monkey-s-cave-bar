// Menú hamburguesa
const burger = document.querySelector(".burger");
const navLinks = document.querySelector(".nav-links");

burger.addEventListener("click", () => {
navLinks.classList.toggle("active");
});

// Efecto parallax en Hero
window.addEventListener("scroll", () => {
const hero = document.querySelector(".hero");
hero.style.backgroundPositionY = window.scrollY * 0.5 + "px";
});

