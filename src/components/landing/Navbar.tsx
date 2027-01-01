import { useRef } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import signature from '@/assets/astrid/signature.webp';
import { FlowerEffects } from './FlowerEffects';

const links = [
  ['#about', 'About'],
  ['#features', 'My work'],
  ['#videos', 'Videos'],
  ['#achievements', 'Achievements'],
  ['#how-it-works', 'Education'],
  ['#journal', 'Journal'],
] as const;

export function Navbar() {
  const mobile = useRef<HTMLDetailsElement>(null);
  const close = () => mobile.current?.removeAttribute('open');
  const sections = links.map(([href, name]) => <a key={href} href={href} onClick={close}>{name}</a>);

  return (
    <header className="masthead">
      <nav className="wrap site-nav" aria-label="Main navigation">
        <a href="#about" aria-label="Astrid Ekaningsih, home" onClick={close}>
          <img className="signature" src={signature} width="438" height="95" alt="asstridzv" />
        </a>
        <div className="section-links">{sections}</div>
        <div className="nav-actions">
          <FlowerEffects />
          <a className="connect-link" href="#contact" onClick={close}>Let’s connect <ArrowUpRight size={17} /></a>
        </div>
        <details ref={mobile} onKeyDown={event => {
          if (event.key === 'Escape') {
            close();
            mobile.current?.querySelector('summary')?.focus();
          }
        }}>
          <summary aria-label="Site menu"><Menu /><X /></summary>
          <div className="mobile-links">{sections}</div>
        </details>
      </nav>
    </header>
  );
}
