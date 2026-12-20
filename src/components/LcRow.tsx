import { useProgress } from '../context/ProgressContext';
import { xKey } from '../lib/progressMath';
import type { Problem } from '../types';
import { Icon } from './Icon';

const LABEL = { E: 'easy', M: 'medium', H: 'hard' } as const;

/** A LeetCode problem: the button opens it on leetcode.com in a new tab, the box is ticked here once it is accepted. */
export function LcRow({ problem: p }: { problem: Problem }) {
  const { state, actions } = useProgress();
  const key = xKey(p.id);
  const on = !!state.checks[key];
  const url = `https://leetcode.com/problems/${p.slug}/`;
  return (
    <div className={`row${on ? ' on' : ''}`}>
      <label>
        <input type="checkbox" checked={on} onChange={(e) => actions.toggleCheck(key, e.target.checked)} />
        <span className="pid">{p.id}</span>
        <span className="txt">
          <a className="ttl" href={url} target="_blank" rel="noopener noreferrer">{p.title}</a>
        </span>
      </label>
      <span className={`tag ${p.difficulty}`}>{LABEL[p.difficulty]}</span>
      <a className="mini lc" href={url} target="_blank" rel="noopener noreferrer">
        LeetCode<Icon name="external" size={13} />
      </a>
    </div>
  );
}
