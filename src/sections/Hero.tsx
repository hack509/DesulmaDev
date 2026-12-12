import { ArrowRight, Download, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { useTypewriter } from '../hooks/useTypewriter';
import { scrollToSection } from '../lib/scroll';
import { ButtonLink } from '../components/ui/Button';
import { SocialIcon } from '../components/ui/Icon';

export function Hero() {
  const role = useTypewriter(profile.roles, { typeMs: 60, deleteMs: 30, holdMs: 2600 });

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__kicker">
            <MapPin size={15} aria-hidden="true" /> Based in {profile.location} · Open to internships &amp; collaborations
          </p>

          <h1 id="hero-title" className="hero__title">
            {profile.name}
          </h1>

          <p className="hero__role">
            <span className="sr-only">{profile.roles.join(', ')}</span>
            <span aria-hidden="true">
              {role}
              <span className="hero__caret" />
            </span>
          </p>

          <p className="hero__lead">{profile.tagline}</p>

          <p className="hero__headline">{profile.headline}</p>

          <div className="hero__ctas">
            <ButtonLink
              href="#projects"
              icon={<ArrowRight size={18} aria-hidden="true" />}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projects');
              }}
            >
              Explore My Projects
            </ButtonLink>
            <ButtonLink
              href={profile.cvUrl}
              download={profile.cvFileName}
              variant="secondary"
              icon={<Download size={18} aria-hidden="true" />}
            >
              Download My CV
            </ButtonLink>
            <a
              href="#contact"
              className="hero__contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
            >
              Contact Me
            </a>
          </div>

          <ul className="hero__socials" aria-label="Social profiles">
            {profile.socials
              .filter((s) => s.icon === 'github' || s.icon === 'linkedin')
              .map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    <SocialIcon icon={s.icon} size={16} />
                    <span>{s.label}</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
          </ul>
        </div>

        <figure className="portrait">
          <img
            src={profile.photo}
            alt={profile.photoAlt}
            width={640}
            height={853}
            fetchPriority="high"
            decoding="async"
          />
          <figcaption className="portrait__caption">
            <span className="portrait__label">Core stack</span> {profile.coreStack.join(', ')}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
