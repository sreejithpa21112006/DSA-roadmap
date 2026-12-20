interface Props {
  title: string;
  sub?: string;
  on: boolean;
  onChange(on: boolean): void;
}

/** A single tickable line of the daily checklist. */
export function CheckRow({ title, sub, on, onChange }: Props) {
  return (
    <div className={`row${on ? ' on' : ''}`}>
      <label>
        <input type="checkbox" checked={on} onChange={(e) => onChange(e.target.checked)} />
        <span className="txt">
          <span className="ttl">{title}</span>
          {sub && <small>{sub}</small>}
        </span>
      </label>
    </div>
  );
}
