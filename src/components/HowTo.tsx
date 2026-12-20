import { Icon } from './Icon';

/** Short guide, folded away by default so it does not crowd the page. */
export function HowTo() {
  return (
    <details className="how">
      <summary><Icon name="help" size={15} />How this works</summary>
      <ol>
        <li>Do the days in order. Each day has numbered steps: learn, practice, check.</li>
        <li>Finish a task, then tick its box. The day turns green when everything is ticked.</li>
        <li>To write code, press <b>code</b> on a problem or open the <b>Code</b> tab. It runs Python right in the page.</li>
        <li>Stuck for 20+ minutes? Open the <b>solution</b>, then tick <b>revisit</b> and redo it later without hints.</li>
      </ol>
    </details>
  );
}
