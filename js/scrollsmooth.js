const scrollButtons = document.querySelectorAll(".smooth-scroll");

scrollButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    const targetSelector = button.getAttribute("href");
    if (!targetSelector || !targetSelector.startsWith("#")) return;

    const targetElement = document.querySelector(targetSelector);
    if (!targetElement) return;

    event.preventDefault();
    targetElement.scrollIntoView({ behavior: "smooth" });
  });
});
