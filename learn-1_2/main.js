/**
 * Цикл анимации: requestAnimationFrame(fn) планирует fn перед следующей отрисовкой.
 * В fn(time) time — DOMHighResTimeStamp (мс). Разница между кадрами — dt — удобна
 * для скорости «пикселей в секунду», чтобы движение не зависело от частоты монитора.
 * Когда движения нет, вызывайте cancelAnimationFrame и не планируйте новый кадр.
 */
const square = document.getElementById("square");
const stage = document.getElementById("stage");
const btnLeft = document.getElementById("btn-left");
const btnRight = document.getElementById("btn-right");

if (!square || !stage || !btnLeft || !btnRight) {
  throw new Error("Не найдены обязательные элементы разметки.");
}

/** Пример начального состояния — дополняйте по необходимости (скорость, границы, флаги кнопок). */
const state = {
  x: 0,
  y: 0,
};

/**
 * Применить текущую позицию к DOM. Вызывайте после изменения state.x / state.y.
 */
function applyTransform() {
  square.style.transform = `translate3d(${state.x}px, ${state.y}px, 0)`;
}

/**
 * Один кадр анимации: dt в миллисекундах (разница времени между кадрами).
 * @param {number} dt
 */
function tick(dt) {
  // TODO: обновить state.x / state.y с учётом ввода (кнопки), dt и границ stage
  void dt; // уберите, когда начнёте использовать dt
}

let rafId = 0;
let lastTime = 0;

function startLoop() {
  if (rafId) return;
  lastTime = 0;

  // TODO: дополнить логику начала цикла
}

function stopLoop() {
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = 0;
  }
  lastTime = 0;
}

// Стартовое положение в DOM
applyTransform();

// TODO: когда нужен непрерывный цикл — startLoop(); когда движения нет — stopLoop().

btnLeft.addEventListener("pointerdown", () => {
  // TODO
});

btnRight.addEventListener("pointerdown", () => {
  // TODO
});

// TODO: pointerup / pointerleave с окна — чтобы отпускание кнопки/уход курсора останавливали движение
