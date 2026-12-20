import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DAYS, PROBLEMS, STARTERS, starterCode } from '../data';
import { useProgress } from '../context/ProgressContext';
import { Icon } from '../components/Icon';
import { runPython, loadPython } from '../lib/pyRunner';
import { OutputPanel, type Output } from '../components/OutputPanel';
import { Timer } from '../components/Timer';

const LABEL = { E: 'easy', M: 'medium', H: 'hard' } as const;
const IDLE = (hasTest: boolean): Output => ({
  status: '',
  tone: '',
  text: hasTest
    ? 'Press Run, or Ctrl/Cmd + Enter. The test at the bottom prints your answer; it is compared with the expected one.'
    : 'Press Run, or Ctrl/Cmd + Enter.',
});

export function CodePage() {
  const params = useParams();
  const navigate = useNavigate();
  const { state, actions, ready } = useProgress();

  const requested = Number(params.id ?? 0);
  const pid = PROBLEMS[requested] ? requested : 0;
  const problem = pid ? PROBLEMS[pid] : null;

  const [text, setText] = useState(() => state.code[pid] ?? starterCode(pid));
  const [out, setOut] = useState<Output>(IDLE(!!problem));
  const [running, setRunning] = useState(false);
  const [resetArmed, setResetArmed] = useState(false);
  const [copied, setCopied] = useState('Copy');
  const [tabTrap, setTabTrap] = useState(true);

  const dirty = useRef(false);
  const pending = useRef<{ id: number; text: string } | null>(null);
  const editor = useRef<HTMLTextAreaElement>(null);
  const saved = state.code[pid];

  // Switching problem: flush unsaved edits of the old one, then load the new one.
  useEffect(() => {
    dirty.current = false;
    setOut(IDLE(!!PROBLEMS[pid]));
    return () => {
      if (pending.current) {
        actions.setCode(pending.current.id, pending.current.text);
        pending.current = null;
      }
    };
  }, [pid, actions]);

  // Show saved code (including code that arrives from another device) until the user starts typing.
  useEffect(() => {
    if (!dirty.current) setText(saved ?? starterCode(pid));
  }, [pid, saved, ready]);

  // Warm up the Python runtime while the user reads the starter code.
  useEffect(() => {
    void loadPython().catch(() => undefined);
  }, []);

  // Save 700 ms after the last keystroke.
  useEffect(() => {
    if (!dirty.current) return;
    pending.current = { id: pid, text };
    const t = setTimeout(() => {
      actions.setCode(pid, text);
      pending.current = null;
    }, 700);
    return () => clearTimeout(t);
  }, [text, pid, actions]);

  const run = useCallback(async () => {
    if (running) return;
    setRunning(true);
    setOut({ status: 'Starting…', tone: '', text: 'Loading the Python runtime (about 5 MB, once)…' });
    try {
      const r = await runPython(text);
      const exp = problem ? STARTERS[String(pid)].exp : null;
      let status = `${r.ms} ms`;
      let tone: Output['tone'] = '';
      let extra = '';
      if (r.failed) {
        status = 'Error';
        tone = 'bad';
      } else if (exp !== null) {
        if (r.output.trim() === exp.trim()) {
          status = `✓ Matches expected · ${r.ms} ms`;
          tone = 'ok';
        } else {
          status = 'Does not match expected';
          tone = 'bad';
          extra = `\n\n--- expected ---\n${exp}`;
        }
      }
      setOut({ status, tone, text: (r.output.trim() ? r.output : '(no output)') + extra });
    } catch (e) {
      setOut({
        status: 'Python could not start',
        tone: 'bad',
        text: `Could not load the Python runtime.\n${e instanceof Error ? e.message : String(e)}\n\nYou can still write your solution here and use Copy to paste it into LeetCode.`,
      });
    } finally {
      setRunning(false);
    }
  }, [running, text, problem, pid]);

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Escape') setTabTrap(false);
    else if (e.key === 'Tab' && tabTrap) {
      e.preventDefault();
      const el = e.currentTarget;
      el.setRangeText('    ', el.selectionStart, el.selectionEnd, 'end');
      dirty.current = true;
      setText(el.value);
    } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      void run();
    }
  };

  const reset = () => {
    if (!resetArmed) {
      setResetArmed(true);
      setTimeout(() => setResetArmed(false), 3000);
      return;
    }
    setResetArmed(false);
    pending.current = null;
    dirty.current = false;
    actions.deleteCode(pid);
    setText(starterCode(pid));
    setOut(IDLE(!!problem));
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied('Copied');
    } catch {
      editor.current?.focus();
      editor.current?.select();
      setCopied('Press Ctrl/Cmd + C');
    }
    setTimeout(() => setCopied('Copy'), 1800);
  };

  return (
    <>
      <div className="pick">
        <label htmlFor="pick" className="sr">Problem</label>
        <select id="pick" value={pid} onChange={(e) => navigate(`/code/${e.target.value}`)}>
          <option value={0}>Scratchpad (free coding)</option>
          {DAYS.map((d) => (
            <optgroup key={d.day} label={`Day ${d.day}: ${d.topic}`}>
              {d.problems.map((p) => (
                <option key={p.id} value={p.id}>{p.id}. {p.title}</option>
              ))}
            </optgroup>
          ))}
        </select>
        {problem && (
          <a className="mini" href={`https://leetcode.com/problems/${problem.slug}/`} target="_blank" rel="noopener noreferrer">
            Open on LeetCode ↗
          </a>
        )}
      </div>

      <div className="ptitle">
        <b>{problem ? `${problem.id}. ${problem.title}` : 'Scratchpad'}</b>
        {problem && <span className={`tag ${problem.difficulty}`}>{LABEL[problem.difficulty]}</span>}
      </div>

      <textarea
        ref={editor}
        className="editor"
        aria-label="Python code"
        spellCheck={false}
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        value={text}
        onChange={(e) => {
          dirty.current = true;
          setText(e.target.value);
        }}
        onKeyDown={onKeyDown}
        onBlur={() => setTabTrap(true)}
      />

      <div className="toolbar">
        <button type="button" className="btn run" disabled={running} onClick={() => void run()}><Icon name="play" size={14} />Run</button>
        <button type="button" className="btn" onClick={reset}><Icon name="reset" size={14} />{resetArmed ? 'Click again to reset' : 'Reset code'}</button>
        <button type="button" className="btn" onClick={() => void copy()}><Icon name="copy" size={14} />{copied}</button>
        {problem && (
          <label className="solved">
            <input
              type="checkbox"
              checked={!!state.checks[`p${pid}`]}
              onChange={(e) => actions.toggleCheck(`p${pid}`, e.target.checked)}
            />
            Solved
          </label>
        )}
        <Timer />
      </div>

      <OutputPanel out={out} />
      <p className="hint">
        Runs Python in this page (Brython), so most of the standard library works, including collections, heapq, bisect,
        itertools, math and functools. An endless loop will freeze the tab. Tab inserts four spaces; press Esc then Tab to
        leave the editor.
      </p>
    </>
  );
}
