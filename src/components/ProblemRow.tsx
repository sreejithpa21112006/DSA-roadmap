import { Link } from 'react-router-dom';
import { Icon } from './Icon';
import type { Problem } from '../types';

const LABEL = { E: 'easy', M: 'medium', H: 'hard' } as const;

interface Props {
  problem: Problem;
  solved: boolean;
  revisit: boolean;
  onSolved(on: boolean): void;
  onRevisit(on: boolean): void;
}

export function ProblemRow({ problem: p, solved, revisit, onSolved, onRevisit }: Props) {
  return (
    <div className={`row${solved ? ' on' : ''}`}>
      <label>
        <input type="checkbox" checked={solved} onChange={(e) => onSolved(e.target.checked)} />
        <span className="pid">{p.id}</span>
        <span className="txt">
          <a className="ttl" href={`https://leetcode.com/problems/${p.slug}/`} target="_blank" rel="noopener noreferrer">
            {p.title}
          </a>
        </span>
      </label>
      <span className={`tag ${p.difficulty}`}>{LABEL[p.difficulty]}</span>
      <a className="mini lc" href={`https://leetcode.com/problems/${p.slug}/`} target="_blank" rel="noopener noreferrer">
        LeetCode<Icon name="external" size={13} />
      </a>
      <Link className="mini" to={`/code/${p.id}`}>code</Link>
      <a className="mini" href={`https://neetcode.io/solutions/${p.slug}`} target="_blank" rel="noopener noreferrer">
        solution
      </a>
      <button type="button" className="mini" aria-pressed={revisit} onClick={() => onRevisit(!revisit)}>
        {revisit ? 'revisit ✓' : 'revisit'}
      </button>
    </div>
  );
}
