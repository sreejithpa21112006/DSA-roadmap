export type Difficulty = 'E' | 'M' | 'H';

export interface Problem {
  id: number;
  title: string;
  slug: string;
  difficulty: Difficulty;
}

export type LinkPair = [name: string, url: string];

export interface Day {
  day: number;
  topic: string;
  concepts: string;
  impl: string;
  demo: string;
  assign: string;
  target: number;
  range: string;
  hours: number;
  problems: Problem[];
  /** more LeetCode problems on the same topic, beyond the main five */
  extra: Problem[];
  learn: { lessons: LinkPair[]; docs: LinkPair[] };
}

/** A day of the 6-day foundation phase that comes before the 10-day core plan. */
export interface FoundationDay {
  n: number;
  topic: string;
  concepts: string;
  demo: string;
  /** one tickable exercise per problem statement in the plan */
  practice: string[];
  platform: string;
  platformTarget: number;
  /** LeetCode problems matched to the day's topics */
  problems: Problem[];
  checks: string[];
  outcome: string;
  hours: number;
  learn: { lessons: LinkPair[]; docs: LinkPair[] };
}

export interface Starter {
  code: string;
  exp: string;
}

/** Everything a learner has done. */
export interface ProgressState {
  /** "p53" (problem solved), "d3.concept", "d3.demo", "d3.t1", "d3.t2", "d3.review" */
  checks: Record<string, boolean>;
  /** problem id -> flagged to revisit */
  revisit: Record<string, boolean>;
  /** "d3" -> number of extra exercises done */
  extra: Record<string, number>;
  /** "YYYY-MM-DD" -> items ticked that day */
  activity: Record<string, number>;
  /** problem id (0 = scratchpad) -> code */
  code: Record<string, string>;
}

export interface Actions {
  toggleCheck(key: string, on: boolean): void;
  toggleRevisit(id: number, on: boolean): void;
  setExtra(dayKey: string, next: number, prev: number): void;
  setCode(id: number, text: string): void;
  deleteCode(id: number): void;
  /** replace everything, used when importing a saved file */
  replaceAll(next: ProgressState): void;
  resetAll(): Promise<void>;
}

export interface Store {
  state: ProgressState;
  ready: boolean;
  error: boolean;
  actions: Actions;
}
