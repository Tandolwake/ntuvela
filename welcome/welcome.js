/* When the full website opens. Change this one line to move the date
   (year-month-day, then the time; +02:00 is South African time). */
const OPENING = "2026-12-28T09:00:00+02:00";

const opening = new Date(OPENING);
const before = document.querySelector("[data-before]");
const after = document.querySelector("[data-after]");
const count = document.querySelector(".count");
const cell = (name) => document.querySelector(`[data-${name}]`);

const inSouthAfrica = (options) =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Johannesburg",
    ...options,
  }).format(opening);
const weekday = inSouthAfrica({ weekday: "long" });
const date = inSouthAfrica({ day: "numeric", month: "long" });
const time = inSouthAfrica({ hour: "2-digit", minute: "2-digit" });
cell("opening").textContent = `${weekday} ${date} at\u00a0${time}`;

const two = (value) => String(value).padStart(2, "0");
let timer;

function update() {
  const left = Math.ceil((opening - Date.now()) / 1000);
  const open = left <= 0;
  before.hidden = open;
  after.hidden = !open;
  if (open) {
    clearInterval(timer);
    return;
  }
  cell("days").textContent = Math.floor(left / 86400);
  cell("hours").textContent = two(Math.floor(left / 3600) % 24);
  cell("minutes").textContent = two(Math.floor(left / 60) % 60);
  cell("seconds").textContent = two(left % 60);
  count.hidden = false;
}

timer = setInterval(update, 1000);
update();
