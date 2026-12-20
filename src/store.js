import { useSyncExternalStore } from "react";
import { RAW_ITEMS } from "./data/rallyData.js";
import { DEMO_NOW, withClock } from "./clock.js";

// Moves people make in the app are saved as a list of small events on top of the sample data.
// The sample data itself never changes, and "reset" just clears the list.
const KEY = "rally-moves";

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
    const known = new Set(RAW_ITEMS.map((i) => i.id));
    return Array.isArray(saved) ? saved.filter((e) => known.has(e.id) && (e.to === "us" || e.to === "them")) : [];
  } catch {
    return [];
  }
}

let events = load();
let notice = null; // the latest move, so the app can announce it and offer undo
let snapshot = build();
const listeners = new Set();

function build() {
  const byId = new Map(RAW_ITEMS.map((i) => [i.id, i]));
  for (const e of events) {
    const item = byId.get(e.id);
    byId.set(e.id, {
      ...item,
      move: e.to,
      courtSince: e.at,
      lastTheirActivityAt: e.to === "us" ? e.at : null,
      history: [...item.history, { at: e.at, to: e.to, by: e.by, note: e.note }],
    });
  }
  return { items: RAW_ITEMS.map((i) => withClock(byId.get(i.id))), events: events.length, notice };
}

function commit() {
  try {
    localStorage.setItem(KEY, JSON.stringify(events));
  } catch {
    /* private mode: moves last for this visit only */
  }
  snapshot = build();
  listeners.forEach((l) => l());
}

/** Send the ball to the other side. `to` is "us" or "them". */
export function passBall(id, to, note = "") {
  const item = snapshot.items.find((i) => i.id === id);
  if (!item || item.move === to) return;
  const at = new Date(DEMO_NOW.getTime() + (events.length + 1) * 60_000).toISOString();
  events = [...events, { id, at, to, by: "You", note: note.trim() || (to === "them" ? "Passed to them" : "Took it back") }];
  notice = { id, title: item.title, to, count: events.length };
  commit();
}

export function undoLast() {
  if (!events.length) return;
  events = events.slice(0, -1);
  notice = null;
  commit();
}

export function resetMoves() {
  events = [];
  notice = null;
  commit();
}

export function dismissNotice() {
  notice = null;
  snapshot = build();
  listeners.forEach((l) => l());
}

function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

const get = () => snapshot;

/** All items with the clock applied, plus how many moves have been made and the latest notice. */
export function useRally() {
  return useSyncExternalStore(subscribe, get);
}
