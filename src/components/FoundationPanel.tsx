import { Link } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext';
import { fDone, fKey, fUnits, xKey } from '../lib/progressMath';
import type { FoundationDay, LinkPair } from '../types';
import { CheckRow } from './CheckRow';
import { DayNavButtons } from './DayNavButtons';
import { LcRow } from './LcRow';
import { Section } from './Section';

const Links = ({ items }: { items: LinkPair[] }) => (
  <>
    {items.map(([name, url], i) => (
      <span key={url + name}>
        {i > 0 && ' · '}
        <a href={url} target="_blank" rel="noopener noreferrer">{name}</a>
      </span>
    ))}
  </>
);

/** One day of the 6-day foundation phase: basics before the core DSA plan. */
export function FoundationPanel({ day: d }: { day: FoundationDay }) {
  const { state, actions } = useProgress();
  const k = fKey(d);
  const u = fUnits(d);
  const c = fDone(state, d);
  const lcDone = d.problems.filter((p) => state.checks[xKey(p.id)]).length;
  const practiceDone = d.practice.filter((_, i) => state.checks[`${k}.p${i}`]).length;
  const tick = (key: string) => ({ on: !!state.checks[key], onChange: (on: boolean) => actions.toggleCheck(key, on) });
  return (
    <article>
      <h2>
        Foundation day {d.n}: {d.topic}
        <span className={`chip${c === u ? ' ok' : ''}`}>{c === u ? 'complete' : `${c} of ${u} done`}</span>
      </h2>
      <div className="brief">
        <p><b>You will learn</b> {d.concepts}</p>
        <p><b>By the end</b> {d.outcome}</p>
      </div>

      <Section n={1} title="Learn" hint="Read these first, then watch the demo and code along with it.">
        {(d.learn.lessons.length > 0 || d.learn.docs.length > 0) && (
          <p className="links">
            <Links items={[...d.learn.lessons, ...d.learn.docs]} />
          </p>
        )}
        <CheckRow title="Watch the demo" sub={d.demo} {...tick(`${k}.demo`)} />
        <CheckRow title="Code along" sub="Type the demo yourself, change a value, run it again." {...tick(`${k}.guided`)} />
      </Section>

      <Section
        n={2}
        title="Practice programs"
        hint="Write each program yourself in the Code tab, run it with two different inputs, then tick it."
        right={<span className="count">{practiceDone}/{d.practice.length}</span>}
      >
        <div className="grid2">
          {d.practice.map((text, i) => (
            <CheckRow key={text} title={text} {...tick(`${k}.p${i}`)} />
          ))}
        </div>
        <p className="after"><Link to="/code">Open the Code tab →</Link></p>
      </Section>

      <Section
        n={3}
        title="LeetCode problems"
        hint="Press LeetCode to open the problem in a new tab, in your own account. Solve it there, then tick it here once it is accepted."
        right={<span className="count">{lcDone}/{d.problems.length}</span>}
      >
        {d.problems.map((p) => (
          <LcRow key={p.id} problem={p} />
        ))}
      </Section>

      <Section n={4} title="Check yourself" hint="Do these without notes or hints. Then recap and fix whatever you got wrong.">
        {d.checks.map((text, i) => (
          <CheckRow key={text} title={text} {...tick(`${k}.c${i}`)} />
        ))}
        <CheckRow title="Review mistakes" sub="Re-run every failed attempt until it passes." {...tick(`${k}.review`)} />
      </Section>

      <DayNavButtons id={`f${d.n}`} />
    </article>
  );
}
