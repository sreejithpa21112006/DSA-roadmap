import { Link } from 'react-router-dom';
import { SEQUENCE } from '../data';
import { Icon } from './Icon';

/** Previous / next day links that run through the foundation days and then the core days. */
export function DayNavButtons({ id }: { id: string }) {
  const i = SEQUENCE.indexOf(id);
  const prev = i > 0 ? SEQUENCE[i - 1] : null;
  const next = i >= 0 && i < SEQUENCE.length - 1 ? SEQUENCE[i + 1] : null;
  return (
    <div className="nav">
      {prev ? <Link className="navbtn" to={`/day/${prev}`}><Icon name="left" size={15} />Previous</Link> : <span className="navbtn off"><Icon name="left" size={15} />Previous</span>}
      {next ? <Link className="navbtn" to={`/day/${next}`}>Next<Icon name="right" size={15} /></Link> : <span className="navbtn off">Next<Icon name="right" size={15} /></span>}
    </div>
  );
}
