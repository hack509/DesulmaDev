import { ArrowUp } from 'lucide-react';
import { navItems, profile } from '../../data/profile';
import { scrollToSection } from '../../lib/scroll';
import { SocialIcon } from '../ui/Icon';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <span className="brand__mark" aria-hidden="true">
            {profile.initials}
          </span>
          <div>
            <p className="site-footer__name">{profile.name}</p>
            <p className="site-footer__role">{profile.roles.join(' · ')}</p>
          </div>
        </div>

        <nav aria-label="Footer">
          <ul className="site-footer__links">
            {navItems
              .filter((n) => n.id !== 'home')
              .map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
          </ul>
        </nav>

        <ul className="site-footer__social" aria-label="Social profiles">
          {profile.socials
            .filter((s) => s.icon !== 'globe')
            .map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  className="icon-btn"
                  aria-label={s.label}
                  title={s.label}
                  {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <SocialIcon icon={s.icon} size={18} />
                </a>
              </li>
            ))}
        </ul>
      </div>
      <div className="container site-footer__bottom">
        <p>
          © {year} {profile.name}. Built with React, TypeScript &amp; Vite.
        </p>
        <button type="button" className="back-to-top" onClick={() => scrollToSection('home')}>
          <ArrowUp size={14} aria-hidden="true" /> Back to top
        </button>
      </div>
    </footer>
  );
}
