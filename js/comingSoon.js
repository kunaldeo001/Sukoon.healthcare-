const launchElement = document.getElementById("launch");
const targetDate = new Date("Sep 25, 2022 00:00:00").getTime();

const formatTime = (value) => (value < 10 ? `0${value}` : String(value));

if (launchElement) {
  const updateCountdown = () => {
    const distance = targetDate - Date.now();
    if (distance <= 0) {
      launchElement.textContent = "Launching Soon";
      return false;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    launchElement.textContent =
      `${formatTime(days)} Days  ${formatTime(hours)} Hours  ` +
      `${formatTime(minutes)} Minutes  ${formatTime(seconds)} Seconds To Go...`;
    return true;
  };

  if (updateCountdown()) {
    const timer = setInterval(() => {
      if (!updateCountdown()) {
        clearInterval(timer);
      }
    }, 1000);
  }
}
