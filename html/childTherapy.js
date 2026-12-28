const ham = document.getElementById("ham");
const menu = document.getElementById("menu");
const closeLinks = document.querySelectorAll(".close");
const nav = document.querySelector("nav");

const HAMBURGER_ICON =
  '<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 1024 1024" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M904 160H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-64c0-4.4-3.6-8-8-8zm0 624H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-64c0-4.4-3.6-8-8-8zm0-312H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-64c0-4.4-3.6-8-8-8z"></path></svg>';
const CLOSE_ICON =
  '<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 1024 1024" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M563.8 512l262.5-312.9c4.4-5.2.7-13.1-6.1-13.1h-79.8c-4.7 0-9.2 2.1-12.3 5.7L511.6 449.8 295.1 191.7c-3-3.6-7.5-5.7-12.3-5.7H203c-6.8 0-10.5 7.9-6.1 13.1L459.4 512 196.9 824.9A7.95 7.95 0 0 0 203 838h79.8c4.7 0 9.2-2.1 12.3-5.7l216.5-258.1 216.5 258.1c3 3.6 7.5 5.7 12.3 5.7h79.8c6.8 0 10.5-7.9 6.1-13.1L563.8 512z"></path></svg>';

if (nav) {
  window.addEventListener("scroll", () => {
    if (document.body.scrollTop >= 50 || document.documentElement.scrollTop >= 50) {
      nav.classList.add("navOnscroll");
    } else {
      nav.classList.remove("navOnscroll");
    }
  });
}

const closeMenu = () => {
  if (!menu || !ham) return;
  menu.classList.remove("open");
  ham.setAttribute("aria-expanded", "false");
  ham.innerHTML = HAMBURGER_ICON;
};

const toggleMenu = () => {
  if (!menu || !ham) return;
  if (menu.classList.contains("open")) {
    closeMenu();
  } else {
    menu.classList.add("open");
    ham.setAttribute("aria-expanded", "true");
    ham.innerHTML = CLOSE_ICON;
  }
};

function scrollr() {
  const container = document.querySelector(".scroll-images");
  if (container) container.scrollBy({ left: 350, behavior: "smooth" });
}

function scrolll() {
  const container = document.querySelector(".scroll-images");
  if (container) container.scrollBy({ left: -350, behavior: "smooth" });
}

if (ham) {
  ham.addEventListener("click", toggleMenu);
  ham.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleMenu();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu && menu.classList.contains("open")) {
    closeMenu();
  }
});

closeLinks.forEach((ele) => {
  ele.addEventListener("click", closeMenu);
});

let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
  showSlides((slideIndex += n));
}

function currentSlide(n) {
  showSlides((slideIndex = n));
}

function showSlides(n) {
  const slides = document.getElementsByClassName("mySlides");
  const dots = document.getElementsByClassName("dot");
  if (slides.length === 0) return;

  if (n > slides.length) slideIndex = 1;
  if (n < 1) slideIndex = slides.length;

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (let i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex - 1].style.display = "block";
  if (dots[slideIndex - 1]) {
    dots[slideIndex - 1].className += " active";
  }
}
