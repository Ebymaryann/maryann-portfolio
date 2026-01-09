
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector("ul");

const hero = document.querySelector('.hero');

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle("show");

    hero.classList.toggle('menu-open');
});

