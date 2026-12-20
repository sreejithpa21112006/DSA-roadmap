import { useCallback, useEffect, useState } from 'react';

/** Countdown used for the 30-minute timed tasks. */
export function useTimer(seconds: number) {
  const [left, setLeft] = useState(seconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setLeft((l) => {
        if (l <= 1) {
          setRunning(false);
          return 0;
        }
        return l - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const toggle = useCallback(() => setRunning((r) => (left > 0 ? !r : false)), [left]);
  const reset = useCallback(() => {
    setRunning(false);
    setLeft(seconds);
  }, [seconds]);

  const label = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
  return { left, label, running, toggle, reset };
}
