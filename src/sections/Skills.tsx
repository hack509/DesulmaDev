import { skillGroups } from '../data/skills';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SkillIcon } from '../components/ui/Icon';

export function Skills() {
  return (
    <section id="skills" className="section section--alt" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          id="skills-title"
          eyebrow="Skills"
          title="Technical skills"
          description="The technologies and practices I use across web development, security and AI."
        />

        <ul className="skills-grid">
          {skillGroups.map((group) => (
            <li key={group.id} data-reveal>
              <article className={`card skill-card skill-card--${group.id}`}>
                <header className="skill-card__header">
                  <span className="skill-card__icon">
                    <SkillIcon icon={group.icon} />
                  </span>
                  <h3 className="card__title">{group.title}</h3>
                </header>
                <p className="skill-card__desc">{group.description}</p>
                <ul className="skill-card__list" aria-label={group.title}>
                  {group.items.map((item) => (
                    <li key={item} className="skill-pill">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
