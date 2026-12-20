import { emptyState } from '../context/stores';
import type { ProgressState } from '../types';

const APP = 'dsa-roadmap';

/** Download all progress and code as a small JSON file. */
export function exportProgress(state: ProgressState) {
  const file = { app: APP, version: 1, savedAt: new Date().toISOString(), state };
  const blob = new Blob([JSON.stringify(file, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `dsa-roadmap-progress-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Read a file made by exportProgress. Throws an Error with a plain message if it is not one. */
export async function readProgressFile(file: File): Promise<ProgressState> {
  if (file.size > 5_000_000) throw new Error('That file is too large to be a progress file.');
  let data: unknown;
  try {
    data = JSON.parse(await file.text());
  } catch {
    throw new Error('That is not a progress file (it is not valid JSON).');
  }
  if (!isRecord(data) || data.app !== APP || !isRecord(data.state)) throw new Error('That file was not exported from this tracker.');
  const s = data.state;
  const out = emptyState();
  const pick = <T,>(src: unknown, ok: (v: unknown) => v is T): Record<string, T> => {
    const r: Record<string, T> = {};
    if (isRecord(src)) for (const [k, v] of Object.entries(src)) if (ok(v)) r[k] = v;
    return r;
  };
  out.checks = pick(s.checks, (v): v is boolean => typeof v === 'boolean');
  out.revisit = pick(s.revisit, (v): v is boolean => typeof v === 'boolean');
  out.extra = pick(s.extra, (v): v is number => typeof v === 'number' && Number.isFinite(v));
  out.activity = pick(s.activity, (v): v is number => typeof v === 'number' && Number.isFinite(v));
  out.code = pick(s.code, (v): v is string => typeof v === 'string');
  return out;
}
