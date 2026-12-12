import { Compass, GraduationCap, Lightbulb, Target } from 'lucide-react';
import { profile } from '../data/profile';
import { certifications } from '../data/certifications';
import { experiences } from '../data/experience';
import { projects } from '../data/projects';
import { SectionHeading } from '../components/ui/SectionHeading';

export function About() {
  // Counts are derived from the data, so they are always verifiable.
  const facts = [
    { value: experiences.length, label: 'Active roles' },
    { value: projects.length, label: 'Projects showcased' },
    { value: certifications.length, label: 'Certifications' },
  ];

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading
          id="about-title"
          eyebrow="About me"
          title="Building reliable, secure digital solutions"
          description="Computer Science student, software developer and cybersecurity enthusiast based in Haiti."
        />

        <div className="about">
          <article className="card about__block about__block--wide" data-reveal>
            <h3 className="card__title">
              <span className="card__icon" aria-hidden="true">
                <Compass size={20} />
              </span>
              Professional Background
            </h3>
            {profile.about.background.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="about__text">
                {paragraph}
              </p>
            ))}
          </article>

          <article className="card about__block" data-reveal>
            <h3 className="card__title">
              <span className="card__icon" aria-hidden="true">
                <Lightbulb size={20} />
              </span>
              Technical Interests
            </h3>
            <ul className="check-list">
              {profile.about.interests.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </article>

          <article className="card about__block" data-reveal>
            <h3 className="card__title">
              <span className="card__icon" aria-hidden="true">
                <Target size={20} />
              </span>
              Career Objectives
            </h3>
            <p className="about__text">{profile.about.objective}</p>
            <p className="about__note">
              <GraduationCap size={16} aria-hidden="true" /> Currently in L1 — Computer Science, Université INUKA
            </p>
          </article>

          <dl className="about__facts" data-reveal>
            {facts.map((fact) => (
              <div key={fact.label} className="fact">
                <dt className="fact__label">{fact.label}</dt>
                <dd className="fact__value">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
