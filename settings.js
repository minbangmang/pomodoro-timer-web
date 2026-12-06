const STORAGE_KEY = 'pomodoroMinutes';
const DEFAULT_MINUTES = 25;
const MIN_MINUTES = 1;
const MAX_MINUTES = 60;

const input = document.querySelector('#timer-minutes');
const saveBtn = document.querySelector('#save-btn');

function parseMinutes(value) {
  if (value.trim() === '') return null;
  const n = Number(value);
  if (!Number.isInteger(n) || n < MIN_MINUTES || n > MAX_MINUTES) return null;
  return n;
}

function updateSaveState() {
  saveBtn.disabled = parseMinutes(input.value) === null;
}

function save() {
  const minutes = parseMinutes(input.value);
  if (minutes === null) return;
  localStorage.setItem(STORAGE_KEY, String(minutes));
}

const saved = parseMinutes(localStorage.getItem(STORAGE_KEY) ?? '');
input.value = saved ?? DEFAULT_MINUTES;
updateSaveState();

input.addEventListener('input', updateSaveState);
saveBtn.addEventListener('click', save);
