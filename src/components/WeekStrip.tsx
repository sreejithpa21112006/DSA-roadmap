import { dayKey, lastDays } from '../lib/dates';
import type { ProgressState } from '../types';

const LETTERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export function WeekStrip({ state }: { state: ProgressState }) {
  return (
    <div className="week">
      <small>This week</small>
      <div className="wd">
        {lastDays(7).map((d) => {
          const key = dayKey(d);
          const n = Math.max(0, state.activity[key] ?? 0);
          return (
            <span key={key} className={n >= 3 ? 'l2' : n > 0 ? 'l1' : ''} title={`${key}: ${n} item${n === 1 ? '' : 's'}`}>
              {LETTERS[d.getDay()]}
            </span>
          );
        })}
      </div>
    </div>
  );
}
