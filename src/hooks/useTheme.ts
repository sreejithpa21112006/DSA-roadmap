import { useCallback, useEffect, useState } from 'react';

export type Theme = 'burgundy' | 'navy';
const KEY = 'dsa-roadmap:theme';

const systemTheme = (): Theme => (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'navy' : 'burgundy');

function stored(): Theme | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'navy' || v === 'burgundy' ? v : null;
  } catch {
    return null;
  }
}

/** Burgundy and white, or dark navy and ivory. Follows the device setting until the button is used once. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => stored() ?? systemTheme());

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!mq) return;
    const onChange = () => {
      if (!stored()) setTheme(systemTheme());
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggle = useCallback(() => {
    setTheme((t) => {
      const next: Theme = t === 'navy' ? 'burgundy' : 'navy';
      try {
        localStorage.setItem(KEY, next);
      } catch {
        /* private window: the choice lasts for this visit only */
      }
      return next;
    });
  }, []);

  return { theme, toggle };
}
