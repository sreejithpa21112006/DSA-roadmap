import { TOTAL_HOURS } from '../data';
import { useCountUp } from '../hooks/useCountUp';
import { overview, streak } from '../lib/progressMath';
import type { ProgressState } from '../types';
import { Icon } from './Icon';
import { WeekStrip } from './WeekStrip';

/** One compact progress strip: overall bar, four numbers, last seven days. */
export function StatsCards({ state }: { state: ProgressState }) {
  const o = overview(state);
  const st = streak(state);
  const pct = useCountUp(o.pct);
  return (
    <div className="summary">
      <div className="sum-top">
        <b className="pct">{Math.round(pct)}%<small> complete</small></b>
        <WeekStrip state={state} />
      </div>
      <div className="line" role="progressbar" aria-label="Overall progress" aria-valuenow={o.pct} aria-valuemin={0} aria-valuemax={100}>
        <i style={{ width: `${pct}%` }} />
      </div>
      <p className="nums">
        <span><Icon name="target" size={14} /><b>{o.solved}</b>/{o.total} problems</span>
        <span><Icon name="calendar" size={14} /><b>{o.daysDone}</b>/{o.totalDays} days</span>
        <span><Icon name="clock" size={14} /><b>{o.hours.toFixed(1)}</b>/{TOTAL_HOURS} h</span>
        <span><Icon name="flame" size={14} /><b>{st}</b> day streak</span>
      </p>
    </div>
  );
}
