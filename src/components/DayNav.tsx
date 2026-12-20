import { Link } from 'react-router-dom';
import { DAYS, FOUNDATION } from '../data';
import { dayDone, fDone, fUnits, unitsOf } from '../lib/progressMath';
import type { ProgressState } from '../types';

export function DayNav({ state, current }: { state: ProgressState; current: string }) {
  return (
    <nav className="phases" aria-label="Days">
      <div className="phase">
        <small>Foundation · 6 days</small>
        <div className="days">
          {FOUNDATION.map((d) => {
            const id = `f${d.n}`;
            const u = fUnits(d);
            const c = fDone(state, d);
            return (
              <Link
                key={id}
                to={`/day/${id}`}
                className={`daybtn${c === u ? ' done' : ''}`}
                aria-current={id === current ? 'true' : undefined}
                aria-label={`Foundation day ${d.n}, ${d.topic}, ${c} of ${u} done`}
                title={`${d.topic} (${c}/${u})`}
              >
                {d.n}
              </Link>
            );
          })}
        </div>
      </div>
      <div className="phase">
        <small>Core DSA · 10 days</small>
        <div className="days">
          {DAYS.map((d) => {
            const id = String(d.day);
            const u = unitsOf(d);
            const c = dayDone(state, d);
            return (
              <Link
                key={id}
                to={`/day/${id}`}
                className={`daybtn${c === u ? ' done' : ''}`}
                aria-current={id === current ? 'true' : undefined}
                aria-label={`Core day ${d.day}, ${d.topic}, ${c} of ${u} done`}
                title={`${d.topic} (${c}/${u})`}
              >
                {d.day}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
