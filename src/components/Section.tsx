import type { ReactNode } from 'react';

/** A numbered step of a day, with one plain sentence saying what to do. */
export function Section({ n, title, hint, right, children }: { n: number; title: string; hint: string; right?: ReactNode; children: ReactNode }) {
  return (
    <section className="sec">
      <header className="sec-h">
        <span className="n" aria-hidden="true">{n}</span>
        <div className="grow">
          <h3>{title}</h3>
          <p>{hint}</p>
        </div>
        {right}
      </header>
      <div className="sec-b">{children}</div>
    </section>
  );
}
