import { Icon } from './Icon';
import { useTimer } from '../hooks/useTimer';

/** 30-minute countdown for the timed coding tasks. */
export function Timer() {
  const t = useTimer(30 * 60);
  return (
    <div className="timer">
      <output aria-label="Timer" className={t.left <= 300 ? 'low' : ''}>{t.label}</output>
      <button type="button" className="btn" onClick={t.toggle}>
        <Icon name={t.running ? 'pause' : 'play'} size={14} />
        {t.running ? 'Pause' : t.left === 0 ? 'Time up' : 'Start'}
      </button>
      <button type="button" className="btn" onClick={t.reset}><Icon name="reset" size={14} />Reset</button>
    </div>
  );
}
