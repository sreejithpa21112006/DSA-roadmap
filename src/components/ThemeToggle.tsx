import { useTheme } from '../hooks/useTheme';
import { Icon } from './Icon';

/** Switches between the burgundy and white theme and the dark navy and ivory theme. */
export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const navy = theme === 'navy';
  return (
    <button
      type="button"
      className="theme-btn"
      onClick={toggle}
      aria-label={navy ? 'Switch to the light burgundy theme' : 'Switch to the dark navy theme'}
      title={navy ? 'Light theme' : 'Dark theme'}
    >
      <Icon name={navy ? 'sun' : 'moon'} size={17} />
    </button>
  );
}
