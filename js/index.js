const ham = document.getElementById("ham");
const burger = document.querySelector(".burger");
const cancel = document.querySelector(".cancel");
const menu = document.getElementById("menu");
const login = document.querySelector(".login-button");

if (cancel) {
  cancel.style.display = "none";
}

const setMenuOpen = (isOpen) => {
  if (!menu) return;
  menu.classList.toggle("open", isOpen);
  if (ham) ham.setAttribute("aria-expanded", String(isOpen));
  if (cancel) cancel.style.display = isOpen ? "block" : "none";
  if (burger) burger.style.display = isOpen ? "none" : "block";
  if (login) login.style.display = isOpen ? "none" : "";
};

const toggleMenu = () => {
  if (!menu) return;
  setMenuOpen(!menu.classList.contains("open"));
};

if (ham) {
  ham.addEventListener("click", toggleMenu);
}

document.querySelectorAll(".menu a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu && menu.classList.contains("open")) {
    setMenuOpen(false);
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 768 && menu && menu.classList.contains("open")) {
    setMenuOpen(false);
  }
});

// FAQ Accordion
const accItems = document.querySelectorAll(".accordion__item");

accItems.forEach((acc) => {
  const btn = acc.querySelector(".accordion__btn");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const isActive = acc.classList.contains("accordion__item--active");
    accItems.forEach((item) => {
      item.classList.remove("accordion__item--active");
      const itemBtn = item.querySelector(".accordion__btn");
      if (itemBtn) itemBtn.setAttribute("aria-expanded", "false");
    });
    if (!isActive) {
      acc.classList.add("accordion__item--active");
      btn.setAttribute("aria-expanded", "true");
    }
  });
});

// Back-to-top button
const backTopElement = document.getElementById("back-top-div");
const minScrolledAmountToBackTop = 600;

if (backTopElement) {
  window.addEventListener("scroll", () => {
    if (window.scrollY < minScrolledAmountToBackTop) {
      backTopElement.classList.add("hidden");
    } else {
      backTopElement.classList.remove("hidden");
    }
  });

  backTopElement.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
