import { useCallback, useEffect, useRef, useState } from 'react';
import { Download, Menu, Send, X } from 'lucide-react';
import { navItems, profile } from '../../data/profile';
import { useScrolled } from '../../hooks/useScrolled';
import type { Theme } from '../../hooks/useTheme';
import { scrollToSection } from '../../lib/scroll';
import type { SectionId } from '../../types';
import { ButtonLink } from '../ui/Button';
import { ThemeToggle } from './ThemeToggle';

interface Props {
  active: SectionId;
  theme: Theme;
  onToggleTheme: () => void;
}

export function Header({ active, theme, onToggleTheme }: Props) {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  const go = (event: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    event.preventDefault();
    setOpen(false);
    // Let the menu close (and body unlock) before scrolling.
    requestAnimationFrame(() => scrollToSection(id));
  };

  // Mobile menu: lock scroll, trap focus, close on Escape.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const menu = menuRef.current;
    const focusables = () =>
      Array.from(menu?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []);
    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== 'Tab') return;
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1180) close(false);
    };

    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open, close]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="container site-header__inner">
        <a href="#home" className="brand" onClick={(e) => go(e, 'home')}>
          <span className="brand__mark" aria-hidden="true">
            {profile.initials}
          </span>
          <span className="brand__name">
            {profile.shortName}
            <span className="brand__accent">.dev</span>
          </span>
          <span className="sr-only"> — back to top</span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`site-nav__link ${active === item.id ? 'is-active' : ''}`}
                  aria-current={active === item.id ? 'location' : undefined}
                  onClick={(e) => go(e, item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a href={profile.cvUrl} download={profile.cvFileName} className="btn btn--ghost btn--sm header-cv" title="Download CV (PDF)">
            <Download size={16} aria-hidden="true" />
            <span>
              CV<span className="sr-only"> — download PDF</span>
            </span>
          </a>
          <ButtonLink href="#contact" size="sm" className="header-cta" onClick={(e) => go(e, 'contact')}>
            Contact
          </ButtonLink>
          <button
            ref={toggleRef}
            type="button"
            className="icon-btn nav-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${open ? 'is-open' : ''}`} hidden={!open}>
        <button type="button" className="mobile-menu__backdrop" aria-label="Close menu" tabIndex={-1} onClick={() => close()} />
        <div
          ref={menuRef}
          id="mobile-menu"
          className="mobile-menu__panel"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="mobile-menu__top">
            <span className="mobile-menu__title">Navigation</span>
            <button type="button" className="icon-btn" aria-label="Close menu" onClick={() => close()}>
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile">
            <ul className="mobile-menu__list">
              {navItems.map((item, index) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`mobile-menu__link ${active === item.id ? 'is-active' : ''}`}
                    aria-current={active === item.id ? 'location' : undefined}
                    onClick={(e) => go(e, item.id)}
                  >
                    <span className="mobile-menu__index" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mobile-menu__actions">
            <ButtonLink href={profile.cvUrl} download={profile.cvFileName} variant="secondary" icon={<Download size={16} aria-hidden="true" />}>
              Download CV
            </ButtonLink>
            <ButtonLink href="#contact" icon={<Send size={16} aria-hidden="true" />} onClick={(e) => go(e, 'contact')}>
              Contact Me
            </ButtonLink>
          </div>
        </div>
      </div>
    </header>
  );
}
