const display = document.querySelector('.clock');
const message = document.querySelector('.timer-message');
const start = document.querySelector('#start');
const modes = [...document.querySelectorAll('.mode')];
let duration = 25 * 60;
let remaining = duration;
let deadline = 0;
let timer = null;

function render() {
  const minutes = Math.floor(remaining / 60).toString().padStart(2, '0');
  const seconds = (remaining % 60).toString().padStart(2, '0');
  display.textContent = `${minutes}:${seconds}`;
  document.title = timer ? `${minutes}:${seconds} — Slowspace` : 'Slowspace — Make room to focus';
}
function stop() {
  clearInterval(timer);
  timer = null;
  start.innerHTML = 'Start session <span>↗</span>';
}
function tick() {
  remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  if (remaining === 0) {
    stop();
    message.textContent = 'Session complete. Take a moment for yourself.';
  }
  render();
}
start.addEventListener('click', () => {
  if (timer) { tick(); if (timer) stop(); render(); return; }
  if (!remaining) remaining = duration;
  deadline = Date.now() + remaining * 1000;
  timer = setInterval(tick, 250);
  start.innerHTML = 'Pause session <span>Ⅱ</span>';
  message.textContent = 'One thing at a time. You’re doing great.';
  render();
});
document.querySelector('#reset').addEventListener('click', () => {
  stop(); remaining = duration; message.textContent = 'A little progress is still progress.'; render();
});
modes.forEach(mode => mode.addEventListener('click', () => {
  stop();
  modes.forEach(item => { item.classList.remove('active'); item.setAttribute('aria-pressed', 'false'); });
  mode.classList.add('active'); mode.setAttribute('aria-pressed', 'true');
  duration = Number(mode.dataset.minutes) * 60; remaining = duration;
  message.textContent = 'A little progress is still progress.'; render();
}));
