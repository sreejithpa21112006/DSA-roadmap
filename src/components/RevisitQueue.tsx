import { Link } from 'react-router-dom';
import { PROBLEMS } from '../data';
import { Icon } from './Icon';
import { useProgress } from '../context/ProgressContext';

export function RevisitQueue() {
  const { state, actions } = useProgress();
  const ids = Object.keys(state.revisit)
    .filter((id) => state.revisit[id] && PROBLEMS[Number(id)])
    .map(Number);

  return (
    <section>
      <h3 className="queue-h">Revisit queue ({ids.length})</h3>
      {ids.length === 0 && (
        <div className="empty">Problems you flag with "revisit" collect here, so you can redo them without hints.</div>
      )}
      {ids.map((id) => {
        const p = PROBLEMS[id];
        return (
          <div className="row" key={id}>
            <span className="pid">{p.id}</span>
            <span className="txt grow">
              {p.title}
              <small>Day {p.day}</small>
            </span>
            <a className="mini lc" href={`https://leetcode.com/problems/${p.slug}/`} target="_blank" rel="noopener noreferrer">
              LeetCode<Icon name="external" size={13} />
            </a>
            <Link className="mini" to={`/code/${p.id}`}>code</Link>
            <button type="button" className="mini" onClick={() => actions.toggleRevisit(id, false)}>remove</button>
          </div>
        );
      })}
    </section>
  );
}
