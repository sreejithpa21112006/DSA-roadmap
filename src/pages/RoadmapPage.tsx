import { Navigate, useParams } from 'react-router-dom';
import { DAYS, FOUNDATION, SEQUENCE } from '../data';
import { useProgress } from '../context/ProgressContext';
import { firstIncompleteDay } from '../lib/progressMath';
import { HowTo } from '../components/HowTo';
import { DayNav } from '../components/DayNav';
import { DayPanel } from '../components/DayPanel';
import { FoundationPanel } from '../components/FoundationPanel';
import { RevisitQueue } from '../components/RevisitQueue';
import { StatsCards } from '../components/StatsCards';
import { UpNext } from '../components/UpNext';

export function RoadmapPage() {
  const { day } = useParams();
  const { state, ready } = useProgress();

  // "/" opens the first day that still has work left, once saved progress has loaded.
  if (day === undefined) {
    if (!ready) return <p className="loading">Loading your progress…</p>;
    return <Navigate to={`/day/${firstIncompleteDay(state)}`} replace />;
  }
  if (!SEQUENCE.includes(day)) return <Navigate to="/" replace />;

  const foundation = day.startsWith('f') ? FOUNDATION.find((d) => `f${d.n}` === day) : undefined;
  const core = foundation ? undefined : DAYS.find((d) => String(d.day) === day);

  return (
    <>
      <StatsCards state={state} />
      <UpNext state={state} />
      <HowTo />
      <DayNav state={state} current={day} />
      {foundation && <FoundationPanel day={foundation} />}
      {core && <DayPanel day={core} />}
      <RevisitQueue />
    </>
  );
}
