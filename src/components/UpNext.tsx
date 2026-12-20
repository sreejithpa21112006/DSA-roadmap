import { Link } from 'react-router-dom';
import { fDone, firstIncompleteFoundation, nextProblem } from '../lib/progressMath';
import { Icon } from './Icon';
import type { ProgressState } from '../types';

/** After the page for the day is showing, scroll to the first task that is not ticked and flash it. */
function jumpToFirstTask() {
  window.setTimeout(() => {
    const row = document.querySelector<HTMLElement>('.sec .row:not(.on)');
    if (!row) return;
    row.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    row.classList.remove('flash');
    void row.offsetWidth;
    row.classList.add('flash');
  }, 350);
}

export function UpNext({ state }: { state: ProgressState }) {
  const f = firstIncompleteFoundation(state);
  const p = f ? null : nextProblem(state);
  return (
    <div className="next">
      {f ? (
        <>
          <div>
            <small>Up next · Foundation day {f.n}</small>
            <b>{f.topic}</b>
          </div>
          <Link className="btn main" to={`/day/f${f.n}`} onClick={jumpToFirstTask}>{fDone(state, f) > 0 ? 'Continue' : 'Start'} <Icon name="right" size={15} /></Link>
        </>
      ) : p ? (
        <>
          <div>
            <small>Up next · Core day {p.day}</small>
            <b>{p.id}. {p.title}</b>
          </div>
          <a className="btn main" href={`https://leetcode.com/problems/${p.slug}/`} target="_blank" rel="noopener noreferrer">Open on LeetCode <Icon name="external" size={15} /></a>
        </>
      ) : (
        <div>
          <small>All done</small>
          <b>All 50 problems solved. Revisit the flagged ones.</b>
        </div>
      )}
    </div>
  );
}
