import { DAYS, FOUNDATION, PROBLEMS, TOTAL_DAYS, TOTAL_PROBLEMS } from '../data';
import type { Day, FoundationDay, Problem, ProgressState } from '../types';
import { dayKey } from './dates';

/** Check key for a LeetCode problem that is not one of the 50 core problems. */
export const xKey = (id: number) => `x${id}`;

/* ---------- core days ---------- */

/** Extra exercises beyond the mapped LeetCode problems (e.g. "8-10 problems" minus 5 mapped). */
export const extraOf = (d: Day) => d.extra.length;

/** Tickable items in a core day: concept, demo, problems, extras, 2 timed tasks, review. */
export const unitsOf = (d: Day) => 2 + d.problems.length + extraOf(d) + 3;

export function dayDone(s: ProgressState, d: Day): number {
  const k = `d${d.day}`;
  let n = 0;
  if (s.checks[`${k}.concept`]) n++;
  if (s.checks[`${k}.demo`]) n++;
  d.problems.forEach((p) => {
    if (s.checks[`p${p.id}`]) n++;
  });
  d.extra.forEach((p) => {
    if (s.checks[xKey(p.id)]) n++;
  });
  (['t1', 't2', 'review'] as const).forEach((x) => {
    if (s.checks[`${k}.${x}`]) n++;
  });
  return n;
}

/* ---------- foundation days ---------- */

export const fKey = (d: FoundationDay) => `df${d.n}`;

/** Concept demo, guided coding, every practice exercise, LeetCode problems, daily checks, review. */
export const fUnits = (d: FoundationDay) => 2 + d.practice.length + d.problems.length + d.checks.length + 1;

export function fDone(s: ProgressState, d: FoundationDay): number {
  const k = fKey(d);
  let n = 0;
  if (s.checks[`${k}.demo`]) n++;
  if (s.checks[`${k}.guided`]) n++;
  d.practice.forEach((_, i) => {
    if (s.checks[`${k}.p${i}`]) n++;
  });
  d.problems.forEach((p) => {
    if (s.checks[xKey(p.id)]) n++;
  });
  d.checks.forEach((_, i) => {
    if (s.checks[`${k}.c${i}`]) n++;
  });
  if (s.checks[`${k}.review`]) n++;
  return n;
}

/* ---------- whole plan ---------- */

export function overview(s: ProgressState) {
  let units = 0;
  let done = 0;
  let hours = 0;
  let daysDone = 0;
  const add = (u: number, c: number, h: number) => {
    units += u;
    done += c;
    hours += (h * c) / u;
    if (c === u) daysDone++;
  };
  FOUNDATION.forEach((d) => add(fUnits(d), fDone(s, d), d.hours));
  DAYS.forEach((d) => add(unitsOf(d), dayDone(s, d), d.hours));
  const solved = Object.keys(PROBLEMS).filter((id) => s.checks[`p${id}`]).length;
  return { solved, total: TOTAL_PROBLEMS, hours, daysDone, totalDays: TOTAL_DAYS, pct: Math.round((100 * done) / units) };
}

/** Consecutive days with activity, counting back from today (or yesterday). */
export function streak(s: ProgressState): number {
  const d = new Date();
  if (!((s.activity[dayKey(d)] ?? 0) > 0)) d.setDate(d.getDate() - 1);
  let n = 0;
  while ((s.activity[dayKey(d)] ?? 0) > 0) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export function nextProblem(s: ProgressState): (Problem & { day: number }) | null {
  for (const d of DAYS) for (const p of d.problems) if (!s.checks[`p${p.id}`]) return PROBLEMS[p.id];
  return null;
}

export function firstIncompleteFoundation(s: ProgressState): FoundationDay | null {
  return FOUNDATION.find((d) => fDone(s, d) < fUnits(d)) ?? null;
}

/** Id of the first day, in study order, that still has work left. */
export function firstIncompleteDay(s: ProgressState): string {
  const f = firstIncompleteFoundation(s);
  if (f) return `f${f.n}`;
  const d = DAYS.find((x) => dayDone(s, x) < unitsOf(x));
  return String(d ? d.day : 1);
}
