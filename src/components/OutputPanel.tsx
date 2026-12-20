export interface Output {
  status: string;
  tone: '' | 'ok' | 'bad';
  text: string;
}

export function OutputPanel({ out }: { out: Output }) {
  return (
    <div className="out">
      <div className="outhead">
        <span>Output</span>
        {out.status && <span className={out.tone}>{out.status}</span>}
      </div>
      <pre className="out-text" aria-live="polite">{out.text}</pre>
    </div>
  );
}
