import { CalendarDays, GraduationCap } from 'lucide-react';
import { education } from '../data/education';
import { SectionHeading } from '../components/ui/SectionHeading';

export function Education() {
  return (
    <section id="education" className="section section--alt" aria-labelledby="education-title">
      <div className="container">
        <SectionHeading
          id="education-title"
          eyebrow="Education"
          title="Education & training"
          description="Academic foundations in computer science, complemented by intensive technical fellowships."
        />

        <div className="edu-grid">
          {education.map((entry) => (
            <article key={entry.id} className="card edu-card" data-reveal>
              <header className="edu-card__header">
                <span className="card__icon" aria-hidden="true">
                  <GraduationCap size={22} />
                </span>
                <div>
                  <h3 className="edu-card__institution">{entry.institution}</h3>
                  <p className="edu-card__program">{entry.program}</p>
                </div>
              </header>

              <div className="edu-card__meta">
                <span>
                  <CalendarDays size={15} aria-hidden="true" /> {entry.start} – {entry.end}
                </span>
                {entry.level && <span className="edu-card__level">Current level: {entry.level}</span>}
              </div>

              {entry.summary && <p className="edu-card__summary">{entry.summary}</p>}

              <div className={`edu-card__tracks ${entry.tracks.length > 1 ? 'edu-card__tracks--split' : ''}`}>
                {entry.tracks.map((track) => (
                  <div key={track.title} className="edu-track">
                    <h4 className="edu-track__title">{track.title}</h4>
                    <ul className="check-list check-list--compact">
                      {track.topics.map((topic) => (
                        <li key={topic}>{topic}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
