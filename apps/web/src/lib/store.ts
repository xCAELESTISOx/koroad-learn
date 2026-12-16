import { useSyncExternalStore } from "react";
import type { Sched } from "./srs";

// Progress lives on the device only (localStorage): no account, no server. It can be saved to a
// file and loaded back on the Progress screen.

export interface Settings {
  /** The Korean original of a question under the Russian text: shown on tap, or always. */
  ko: "tap" | "always";
  haptics: boolean;
  /** Every topic and test open from the start, instead of one after another. */
  freeOrder: boolean;
}

export interface ExamResult {
  at: number;
  score: number;
  right: number;
  total: number;
}

/** Best result of a topic or block test. */
export interface TestResult {
  /** Best share of right answers, 0–100. */
  best: number;
  passed: boolean;
  at: number;
  tries: number;
}

export interface Progress {
  /** Scheduling of every question answered at least once (FSRS). */
  q: Record<string, Sched>;
  /** Answers per local day, "2026-11-13": 12. */
  days: Record<string, number>;
  exams: ExamResult[];
  /** Course: lessons read (topic id → time) and tests taken (topic or block id → result). */
  course: { read: Record<string, number>; tests: Record<string, TestResult> };
  settings: Settings;
  installHiddenAt?: number;
}

export const KEY = "koroad-learn:v1";
const DEFAULTS: Settings = { ko: "tap", haptics: true, freeOrder: false };

export function localDay(t = Date.now()): string {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Reads any saved progress, older versions included (their word data is dropped). */
export function normalize(raw: unknown): Progress {
  const p = (raw && typeof raw === "object" ? raw : {}) as Partial<Progress>;
  const s = { ...p.settings } as Partial<Settings>;
  return {
    q: p.q ?? {},
    days: p.days ?? {},
    exams: p.exams ?? [],
    course: { read: p.course?.read ?? {}, tests: p.course?.tests ?? {} },
    settings: { ko: s.ko ?? DEFAULTS.ko, haptics: s.haptics ?? DEFAULTS.haptics, freeOrder: s.freeOrder ?? DEFAULTS.freeOrder },
    ...(p.installHiddenAt ? { installHiddenAt: p.installHiddenAt } : {}),
  };
}

function read(): Progress {
  try {
    return normalize(JSON.parse(localStorage.getItem(KEY) ?? "null"));
  } catch {
    return normalize(null);
  }
}

let state = read();
const listeners = new Set<() => void>();

export function getProgress(): Progress {
  return state;
}

export function update(fn: (p: Progress) => Progress | void) {
  const draft = structuredClone(state);
  state = fn(draft) ?? draft;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage full or blocked (private mode): progress stays in memory for this visit.
  }
  listeners.forEach((l) => l());
}

export function replaceProgress(raw: unknown) {
  update(() => normalize(raw));
}

export function useProgress(): Progress {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
  );
}

/** Days in a row with at least one answer, counting today only once something is done today. */
export function streak(days: Record<string, number>, now = Date.now()): number {
  let t = now;
  if (!days[localDay(t)]) t -= 86_400_000;
  let n = 0;
  while (days[localDay(t)]) {
    n++;
    t -= 86_400_000;
  }
  return n;
}
