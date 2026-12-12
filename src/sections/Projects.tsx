import { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { projectFilters, projects } from '../data/projects';
import type { ProjectCategory } from '../types';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ChipList, StatusBadge } from '../components/ui/Badges';
import { ProjectCover } from '../components/ProjectCover';
import { GithubIcon } from '../components/ui/Icon';
import { useReveal } from '../hooks/useReveal';

type Filter = 'All' | ProjectCategory;

interface Props {
  onOpenProject: (id: string) => void;
}

export function Projects({ onOpenProject }: Props) {
  const [filter, setFilter] = useState<Filter>('All');

  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter],
  );

  const counts = useMemo(() => {
    const map = new Map<Filter, number>([['All', projects.length]]);
    for (const f of projectFilters) {
      if (f !== 'All') map.set(f, projects.filter((p) => p.categories.includes(f)).length);
    }
    return map;
  }, []);

  // Newly rendered cards after a filter change must also be revealed.
  useReveal(filter);

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          id="projects-title"
          eyebrow="Projects"
          title="Featured projects"
          description="Products I lead or contribute to — from LegalTech AI to real estate and education platforms."
        />

        <div className="filters" role="group" aria-label="Filter projects by category" data-reveal>
          {projectFilters.map((f) => (
            <button
              key={f}
              type="button"
              className={`filter ${filter === f ? 'is-active' : ''}`}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
              <span className="filter__count" aria-hidden="true">
                {counts.get(f) ?? 0}
              </span>
            </button>
          ))}
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {visible.length} {visible.length === 1 ? 'project' : 'projects'} shown
        </p>

        <ul className="projects-grid" data-testid="projects-grid">
          {visible.map((project) => (
            <li key={project.id} className="project-card-wrap" data-reveal>
              <article className={`card project-card ${project.featured ? 'project-card--featured' : ''}`} data-testid="project-card">
                <div className="project-cover">
                  <ProjectCover project={project} />
                  <div className="project-cover__badges">
                    <StatusBadge status={project.status} />
                  </div>
                </div>

                <div className="project-card__body">
                  <p className="project-card__category">{project.categories.join(' · ')}</p>
                  <h3 className="project-card__title">{project.name}</h3>
                  <p className="project-card__tagline">{project.tagline}</p>
                  <p className="project-card__summary">{project.summary}</p>

                  <ul className="project-card__features" aria-label={`Key features of ${project.name}`}>
                    {project.features.slice(0, 3).map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>

                  <ChipList items={project.stack} label={`Tech stack of ${project.name}`} />

                  <div className="project-card__actions">
                    {project.liveUrl && (
                      <a className="btn btn--primary btn--sm" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <span>Live Demo</span>
                        <ExternalLink size={15} aria-hidden="true" />
                        <span className="sr-only"> of {project.name} (opens in a new tab)</span>
                      </a>
                    )}
                    {project.sourceUrl && (
                      <a className="btn btn--secondary btn--sm" href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
                        <GithubIcon size={15} />
                        <span>Source Code</span>
                        <span className="sr-only"> of {project.name} (opens in a new tab)</span>
                      </a>
                    )}
                    {!project.liveUrl && !project.sourceUrl && (
                      <span className="project-card__private">No public demo or repository yet</span>
                    )}
                  </div>
                  <button
                    type="button"
                    className="project-card__details"
                    onClick={() => onOpenProject(project.id)}
                    aria-label={`View details of ${project.name}`}
                  >
                    <span>View details</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
