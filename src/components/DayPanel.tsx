import { useProgress } from '../context/ProgressContext';
import { dayDone, extraOf, unitsOf, xKey } from '../lib/progressMath';
import type { Day, LinkPair } from '../types';
import { CheckRow } from './CheckRow';
import { DayNavButtons } from './DayNavButtons';
import { LcRow } from './LcRow';
import { ProblemRow } from './ProblemRow';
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

export function DayPanel({ day: d }: { day: Day }) {
  const { state, actions } = useProgress();
  const k = `d${d.day}`;
  const u = unitsOf(d);
  const c = dayDone(state, d);
  const ex = extraOf(d);
  const exDone = d.extra.filter((p) => state.checks[xKey(p.id)]).length;
  const solved = d.problems.filter((p) => state.checks[`p${p.id}`]).length;
  const tick = (key: string) => ({ on: !!state.checks[key], onChange: (on: boolean) => actions.toggleCheck(key, on) });

  return (
    <article>
      <h2>
        Core day {d.day}: {d.topic}
        <span className={`chip${c === u ? ' ok' : ''}`}>{c === u ? 'complete' : `${c} of ${u} done`}</span>
      </h2>
      <div className="brief">
        <p><b>You will learn</b> {d.concepts}</p>
        <p><b>In Python</b> {d.impl}</p>
      </div>

      <Section n={1} title="Learn" hint="Watch or read these first, then follow the demo before you attempt any problem.">
        <p className="links">
          <Links items={[...d.learn.lessons, ...d.learn.docs]} />
        </p>
        <CheckRow title="Read or watch the lessons" sub="Use the links above, or your live concept session." {...tick(`${k}.concept`)} />
        <CheckRow title="Watch the demo" sub={d.demo} {...tick(`${k}.demo`)} />
      </Section>

      <Section
        n={2}
        title="LeetCode problems"
        hint="Press LeetCode to open the problem in a new tab and solve it there. Tick it once accepted. Need to practise first? Use code. Needed help? Press revisit."
        right={<span className="count">{solved}/{d.problems.length}</span>}
      >
        {d.problems.map((p) => (
          <ProblemRow
            key={p.id}
            problem={p}
            solved={!!state.checks[`p${p.id}`]}
            revisit={!!state.revisit[p.id]}
            onSolved={(on) => actions.toggleCheck(`p${p.id}`, on)}
            onRevisit={(on) => actions.toggleRevisit(p.id, on)}
          />
        ))}
      </Section>

      {ex > 0 && (
        <Section
          n={3}
          title="More LeetCode on this topic"
          hint="Extra problems on the same ideas. Press LeetCode to open each one in a new tab, then tick it once accepted."
          right={<span className="count">{exDone}/{ex}</span>}
        >
          {d.extra.map((p) => (
            <LcRow key={p.id} problem={p} />
          ))}
        </Section>
      )}

      <Section n={ex > 0 ? 4 : 3} title="Check yourself" hint="Two 30-minute timed tasks with no hints, then review your work. The Code tab has a timer.">
        <CheckRow title="Timed task 1" sub="30 minutes, no hints" {...tick(`${k}.t1`)} />
        <CheckRow title="Timed task 2" sub="30 minutes, no hints" {...tick(`${k}.t2`)} />
        <CheckRow title="Review complexity and edge cases" sub="State time and space cost. Test empty, single and duplicate inputs." {...tick(`${k}.review`)} />
      </Section>

      <DayNavButtons id={String(d.day)} />
    </article>
  );
}
