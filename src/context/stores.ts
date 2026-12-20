import { useEffect, useMemo, useState } from 'react';
import { dayKey } from '../lib/dates';
import type { Actions, ProgressState, Store } from '../types';

export const emptyState = (): ProgressState => ({ checks: {}, revisit: {}, extra: {}, activity: {}, code: {} });

/** Same key as before, so progress saved by earlier versions is kept. */
const STORAGE_KEY = 'dsa-roadmap:guest:v1';

function loadSaved(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...emptyState(), ...(JSON.parse(raw) as Partial<ProgressState>) } : emptyState();
  } catch {
    return emptyState();
  }
}

/** Progress kept in this browser (localStorage). */
export function useLocalStore(): Store {
  const [state, setState] = useState<ProgressState>(loadSaved);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage can be unavailable (private window); the app still works for this visit */
    }
  }, [state]);

  const actions = useMemo<Actions>(
    () => ({
      toggleCheck(key, on) {
        const day = dayKey();
        setState((s) => ({
          ...s,
          checks: { ...s.checks, [key]: on },
          activity: { ...s.activity, [day]: Math.max(0, (s.activity[day] ?? 0) + (on ? 1 : -1)) },
        }));
      },
      toggleRevisit(id, on) {
        setState((s) => {
          const revisit = { ...s.revisit };
          if (on) revisit[id] = true;
          else delete revisit[id];
          return { ...s, revisit };
        });
      },
      setExtra(dk, next, prev) {
        const day = dayKey();
        setState((s) => ({
          ...s,
          extra: { ...s.extra, [dk]: next },
          activity: { ...s.activity, [day]: Math.max(0, (s.activity[day] ?? 0) + (next - prev)) },
        }));
      },
      setCode(id, text) {
        setState((s) => ({ ...s, code: { ...s.code, [id]: text } }));
      },
      deleteCode(id) {
        setState((s) => {
          const code = { ...s.code };
          delete code[id];
          return { ...s, code };
        });
      },
      replaceAll(next) {
        setState({ ...emptyState(), ...next });
      },
      async resetAll() {
        setState(emptyState());
      },
    }),
    [],
  );

  return { state, ready: true, error: false, actions };
}
