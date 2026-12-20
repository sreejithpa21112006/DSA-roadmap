import roadmap from './roadmap.json';
import starters from './starters.json';
import foundation from './foundation.json';
import type { Day, FoundationDay, Problem, Starter } from '../types';

export const DAYS = roadmap as unknown as Day[];
export const FOUNDATION = foundation as unknown as FoundationDay[];
export const STARTERS = starters as unknown as Record<string, Starter>;

export const PROBLEMS: Record<number, Problem & { day: number }> = {};
DAYS.forEach((d) => d.problems.forEach((p) => (PROBLEMS[p.id] = { ...p, day: d.day })));

export const TOTAL_PROBLEMS = Object.keys(PROBLEMS).length;
export const TOTAL_HOURS = DAYS.reduce((n, d) => n + d.hours, 0) + FOUNDATION.reduce((n, d) => n + d.hours, 0);
export const TOTAL_DAYS = DAYS.length + FOUNDATION.length;

/** Every day id in study order: foundation days are "f1".."f6", core days are "1".."10". */
export const SEQUENCE: string[] = [...FOUNDATION.map((d) => `f${d.n}`), ...DAYS.map((d) => String(d.day))];

export const SCRATCHPAD = `# Scratchpad: write anything and press Run.
from collections import Counter, defaultdict, deque
import heapq, bisect

print("hello, DSA")
`;

export const starterCode = (id: number) => (id ? STARTERS[String(id)].code : SCRATCHPAD);
