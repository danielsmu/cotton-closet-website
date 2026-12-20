// Opening hours, in shop time. Keep in step with the hours table in index.html.
const OPEN_DAYS = [2, 3, 4, 5, 6]; // Tuesday to Saturday
const OPENS = 12 * 60;
const CLOSES = 18 * 60;
const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function shopTime(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Chicago",
      weekday: "long", month: "numeric", day: "numeric",
      hour: "numeric", minute: "numeric", hourCycle: "h23",
    }).formatToParts(now).map((p) => [p.type, p.value])
  );
  return {
    day: DAY_NAMES.indexOf(parts.weekday),
    month: Number(parts.month),
    date: Number(parts.day),
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

// Days when the usual hours may not apply, so the page never claims to be open.
function mayBeHoliday({ day, month, date }) {
  return (
    (month === 12 && (date === 24 || date === 25 || date === 31)) ||
    (month === 1 && date === 1) ||
    (month === 7 && date === 4) ||
    (month === 11 && day === 4 && date >= 22 && date <= 28) // Thanksgiving
  );
}

function statusFor(t) {
  const openToday = OPEN_DAYS.includes(t.day);
  if (openToday && t.minutes < CLOSES && mayBeHoliday(t)) {
    return { text: "Holiday hours may differ today, so please call first", open: false };
  }
  if (openToday && t.minutes >= OPENS && t.minutes < CLOSES) {
    return { text: "Open now until 6 pm", open: true };
  }
  if (openToday && t.minutes < OPENS) {
    return { text: "Opens today at 12 pm", open: false };
  }
  let ahead = 1;
  while (!OPEN_DAYS.includes((t.day + ahead) % 7)) ahead++;
  const next = ahead === 1 ? "tomorrow" : DAY_NAMES[(t.day + ahead) % 7];
  return { text: `Closed now, open ${next} at 12 pm`, open: false };
}

const time = shopTime();
const status = statusFor(time);
const el = document.getElementById("status");
el.textContent = status.text;
el.classList.toggle("is-open", status.open);
document.querySelector(`.hours tr[data-day="${time.day}"]`)?.classList.add("today");
