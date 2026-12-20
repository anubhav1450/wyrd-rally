// The demo runs on a fixed "now" so everyone sees the same ages, whatever day they open it.
// Everything time-based in the app is derived from this one value and the dates in the data.
// To use the real clock instead, change DEMO_NOW to `new Date()`.
export const DEMO_NOW = new Date("2026-12-21T10:30:00+05:30");

/** An item that has crossed between us and them this many times is flagged as stuck in a rally. */
export const STUCK_AT = 3;

const HOUR = 3_600_000;
const DAY = 24 * HOUR;

const dayStart = (d) => {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x.getTime();
};

/** Whole calendar days from `a` to `b` (positive when b is later). */
export function calendarDays(a, b = DEMO_NOW) {
  return Math.round((dayStart(b) - dayStart(a)) / DAY);
}

export function hoursSince(iso, now = DEMO_NOW) {
  return (now - new Date(iso)) / HOUR;
}

/** "28 min ago", "3 hours ago", "Yesterday", "4 days ago". */
export function relativeTime(iso, now = DEMO_NOW) {
  const mins = Math.round((now - new Date(iso)) / 60_000);
  if (mins < 60) return `${Math.max(mins, 1)} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
  const days = calendarDays(iso, now);
  return days === 1 ? "Yesterday" : `${days} days ago`;
}

/** Number of times the ball crossed between us and them (not counting the first entry). */
export function bounceCount(history) {
  let n = 0;
  for (let i = 1; i < history.length; i++) {
    const a = history[i - 1].to;
    const b = history[i].to;
    if (a !== b && a !== "done" && b !== "done") n++;
  }
  return n;
}

/**
 * The waiting clock. It runs from when the ball last moved, and only the other side's
 * visible activity (lastTheirActivityAt) can restart it, never an internal edit.
 */
export function waitingHours(item, now = DEMO_NOW) {
  const start = Math.max(
    new Date(item.courtSince).getTime(),
    item.lastTheirActivityAt ? new Date(item.lastTheirActivityAt).getTime() : 0,
  );
  return (now - start) / HOUR;
}

/** Follow-up rhythm for items waiting on someone else: first nudge at 24h, second at 48h, escalate at 72h. */
export const NUDGE_BANDS = [
  { level: 3, afterHours: 72, label: "Escalate" },
  { level: 2, afterHours: 48, label: "Second nudge due" },
  { level: 1, afterHours: 24, label: "Follow-up due" },
];

export function nudgeFor(hours) {
  if (hours == null) return null;
  return NUDGE_BANDS.find((b) => hours >= b.afterHours) || null;
}

function dueLabel(dueAt) {
  const d = calendarDays(DEMO_NOW, dueAt);
  if (d === 0) return "Today";
  if (d === 1) return "Tomorrow";
  if (d === -1) return "Yesterday";
  return d > 0 ? `In ${d}d` : `${-d}d ago`;
}

function ageLabel(item, isLate, dueToday) {
  if (item.move === "done") return "Done";
  if (item.move === "them") {
    const days = Math.floor(waitingHours(item) / 24);
    return days < 1 ? "Waiting today" : `Waiting ${days}d`;
  }
  if (isLate) return `${calendarDays(item.dueAt)}d overdue`;
  if (dueToday) return "Due today";
  const d = calendarDays(DEMO_NOW, item.dueAt);
  return d === 1 ? "Due tomorrow" : `Due in ${d}d`;
}

/** Adds the fields every screen reads. The stored item is not changed. */
export function withClock(item) {
  const open = item.move !== "done";
  const isLate = open && new Date(item.dueAt) < DEMO_NOW;
  const dueToday = open && calendarDays(DEMO_NOW, item.dueAt) === 0;
  return {
    ...item,
    isLate,
    dueToday,
    dueLabel: dueLabel(item.dueAt),
    ageLabel: ageLabel(item, isLate, dueToday),
    waitingHours: item.move === "them" ? waitingHours(item) : null,
    nudge: item.move === "them" ? nudgeFor(waitingHours(item)) : null,
    bounces: bounceCount(item.history),
    stuck: bounceCount(item.history) >= STUCK_AT ? bounceCount(item.history) : 0,
  };
}

const PAGE_LOADED = Date.now();

/** The demo "now" plus the real seconds since the page opened, so countdowns visibly tick. */
export function liveNow() {
  return new Date(DEMO_NOW.getTime() + (Date.now() - PAGE_LOADED));
}

/** "Today · 12:00 PM" / "Tomorrow · 11:00 AM" / "Mon 22 Dec · 11:00 AM". */
export function formatWhen(iso, now = DEMO_NOW) {
  const d = new Date(iso);
  const days = calendarDays(now, d);
  const time = d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true }).toUpperCase();
  const day = days === 0 ? "Today" : days === 1 ? "Tomorrow" : days === -1 ? "Yesterday" : d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
  return `${day} · ${time}`;
}
