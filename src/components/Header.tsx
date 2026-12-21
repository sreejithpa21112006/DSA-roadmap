import { Link, useLocation } from 'react-router-dom';
import { Icon, Logo } from './Icon';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  const onCode = useLocation().pathname.startsWith('/code');
  return (
    <header className="top">
      <h1><Logo size={26} />Python DSA roadmap</h1>
      <nav className="tabs" aria-label="Views">
        <Link to="/" className={onCode ? 'tab' : 'tab on'} aria-current={onCode ? undefined : 'page'}><Icon name="roadmap" />Roadmap</Link>
        <Link to="/code" className={onCode ? 'tab on' : 'tab'} aria-current={onCode ? 'page' : undefined}><Icon name="code" />Code</Link>
      </nav>
      <ThemeToggle />
    </header>
  );
}
