const STORAGE_KEY = 'pomodoroMinutes';
const DEFAULT_MINUTES = 25;

function loadInitialSeconds() {
  const n = Number(localStorage.getItem(STORAGE_KEY));
  const minutes = Number.isInteger(n) && n >= 1 && n <= 60 ? n : DEFAULT_MINUTES;
  return minutes * 60;
}

let initialSeconds = loadInitialSeconds();

const timerEl = document.querySelector('.timer');
const startBtn = document.querySelector('.btn-start');
const stopBtn = document.querySelector('.btn-stop');
const resetBtn = document.querySelector('.btn-reset');

let remaining = initialSeconds;
let intervalId = null;

function render() {
  const m = String(Math.floor(remaining / 60)).padStart(2, '0');
  const s = String(remaining % 60).padStart(2, '0');
  timerEl.textContent = `${m}:${s}`;
}

function startTimer() {
  if (intervalId !== null || remaining <= 0) return;
  intervalId = setInterval(() => {
    remaining -= 1;
    render();
    if (remaining <= 0) stopTimer();
  }, 1000);
}

function stopTimer() {
  clearInterval(intervalId);
  intervalId = null;
}

function resetTimer() {
  stopTimer();
  initialSeconds = loadInitialSeconds();
  remaining = initialSeconds;
  render();
}

// 뒤로가기(bfcache)로 돌아왔을 때도 변경된 시간 반영
window.addEventListener('pageshow', (e) => {
  if (e.persisted) resetTimer();
});

const clockEl = document.querySelector('.clock');

function renderClock() {
  clockEl.textContent = new Date().toLocaleTimeString('ko-KR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

renderClock();
setInterval(renderClock, 1000);

startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);

render();
