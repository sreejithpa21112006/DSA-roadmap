import { useRef, useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { exportProgress, readProgressFile } from '../lib/backup';
import { Icon } from './Icon';

export function Footer() {
  const { state, actions } = useProgress();
  const [confirming, setConfirming] = useState(false);
  const [message, setMessage] = useState('');
  const fileInput = useRef<HTMLInputElement>(null);

  const onImport = async (file: File | undefined) => {
    if (!file) return;
    try {
      const next = await readProgressFile(file);
      if (!window.confirm('Replace the progress and code in this browser with the contents of this file?')) return;
      actions.replaceAll(next);
      setMessage('Progress imported.');
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'Could not read that file.');
    } finally {
      if (fileInput.current) fileInput.current.value = '';
    }
  };

  return (
    <footer className="foot">
      <span className="foot-note">
        {message || 'Saved in this browser. Use Export to back it up or move it to another device.'}
      </span>
      <span className="foot-actions">
        <button type="button" onClick={() => { exportProgress(state); setMessage('Progress file downloaded.'); }}>
          <Icon name="download" size={14} />Export
        </button>
        <button type="button" onClick={() => fileInput.current?.click()}>
          <Icon name="upload" size={14} />Import
        </button>
        <input ref={fileInput} type="file" accept="application/json,.json" hidden onChange={(e) => void onImport(e.target.files?.[0])} />
        {confirming ? (
          <>
            <span>Erase all ticks, code and streak?</span>
            <button type="button" className="danger" onClick={() => void actions.resetAll().then(() => { setConfirming(false); setMessage('Progress erased.'); })}>Yes, erase</button>
            <button type="button" onClick={() => setConfirming(false)}>Cancel</button>
          </>
        ) : (
          <button type="button" onClick={() => setConfirming(true)}>Reset progress</button>
        )}
      </span>
    </footer>
  );
}
