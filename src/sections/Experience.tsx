import { Briefcase, CalendarDays, ExternalLink, MapPin } from 'lucide-react';
import { experiences } from '../data/experience';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ChipList, Monogram } from '../components/ui/Badges';

interface Props {
  onOpenProject: (id: string) => void;
}

const accents = ['#3B82F6', '#8B5CF6', '#06B6D4', '#22C55E'];

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function Experience({ onOpenProject }: Props) {
  return (
    <section id="experience" className="section section--alt" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading
          id="experience-title"
          eyebrow="Experience"
          title="Professional experience"
          description="Roles where I design, build and lead software products."
        />

        <ol className="timeline">
          {experiences.map((exp, i) => (
            <li key={exp.id} className="timeline__item" data-reveal>
              <span className="timeline__marker" aria-hidden="true" />
              <article className="card timeline__card">
                <header className="timeline__header">
                  {exp.logo ? (
                    <img src={exp.logo} alt="" className="timeline__logo" width={48} height={48} loading="lazy" />
                  ) : (
                    <Monogram text={initials(exp.organization)} accent={accents[i % accents.length] ?? '#3B82F6'} size="lg" />
                  )}
                  <div className="timeline__heading">
                    <h3 className="timeline__role">{exp.role}</h3>
                    <p className="timeline__org">
                      {exp.organization}
                      {exp.context && <span className="timeline__context"> — {exp.context}</span>}
                    </p>
                  </div>
                </header>

                <ul className="timeline__meta" aria-label="Details">
                  <li>
                    <CalendarDays size={15} aria-hidden="true" />
                    <span>
                      {exp.start} – {exp.end}
                    </span>
                  </li>
                  <li>
                    <Briefcase size={15} aria-hidden="true" />
                    <span>{exp.type}</span>
                  </li>
                  {exp.location && (
                    <li>
                      <MapPin size={15} aria-hidden="true" />
                      <span>{exp.location}</span>
                    </li>
                  )}
                </ul>

                <p className="timeline__desc">{exp.description}</p>
                <ChipList items={exp.skills} label={`Skills used at ${exp.organization}`} />

                {(exp.url || exp.projectId) && (
                  <div className="timeline__links">
                    {exp.projectId && (
                      <button type="button" className="text-link" onClick={() => onOpenProject(exp.projectId!)}>
                        View project details
                      </button>
                    )}
                    {exp.url && (
                      <a className="text-link" href={exp.url} target="_blank" rel="noopener noreferrer">
                        Visit website <ExternalLink size={14} aria-hidden="true" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                  </div>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
