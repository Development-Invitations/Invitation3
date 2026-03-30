const slides = document.querySelectorAll(".slide");
const bar = document.getElementById("progressBar");
const items = document.querySelectorAll(".slide-item");
const startTimer = document.getElementById("startTimer");

// ⏸️ состояние паузы
let isPaused = false;

// ⏱️ Время для каждого слайда в миллисекундах
const durations = [
  10000,  // 1 слайд
  16000,  // 2
  16000,  // 3
  999999  // 4 финальный
];

let current = 0;
let progress = 0;
let duration = durations[current];

// Функция показа слайда
function showSlide(index) {
  slides.forEach(s => s.classList.remove("active"));
  slides[index].classList.add("active");

  progress = 0;
  duration = durations[index];
  bar.style.width = "0%";

  // Синхронный таймер для первого слайда
  if (index === 0 && startTimer) {
    startTimer.innerText = Math.ceil(duration / 1000);
  }
}

// Функция перехода на следующий слайд
function nextSlide() {
  if (current < slides.length - 1) {
    current++;
    showSlide(current);
  }
}

showSlide(current);

// 🖱️ + 👆 Пауза при наведении / удержании на slide-item
items.forEach(item => {
  item.addEventListener("mouseenter", () => isPaused = true);
  item.addEventListener("mouseleave", () => isPaused = false);
  item.addEventListener("touchstart", () => isPaused = true);
  item.addEventListener("touchend", () => isPaused = false);
  item.addEventListener("touchcancel", () => isPaused = false);
});

// ▶️ основной таймер автоскролла + прогресс-бар
const interval = 100; // обновление каждые 100мс
setInterval(() => {
  if (isPaused || duration === 999999) return;

  progress += 100 / (duration / interval);
  bar.style.width = progress + "%";

  // Синхронно обновляем таймер на первом слайде
  if (current === 0 && startTimer) {
    const remaining = Math.ceil((duration - (progress / 100 * duration)) / 1000);
    startTimer.innerText = remaining >= 0 ? remaining : 0;
  }

  if (progress >= 100) {
    nextSlide();
  }
}, interval);

// 💍 Обратный отсчёт до свадьбы
const countdown = document.getElementById("countdown");
const weddingDate = new Date("June 20, 2026 18:00:00").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const diff = weddingDate - now;

  if (diff <= 0) {
    countdown.innerHTML = "Уже началось!";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);

  countdown.innerHTML = `${days}д ${hours}ч ${minutes}м`;
}, 1000);