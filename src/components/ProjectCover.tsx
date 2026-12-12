import { Brain, Building2, Code2, GraduationCap, ShieldCheck, Truck, type LucideIcon } from 'lucide-react';
import type { Project } from '../types';

const icons: Record<string, LucideIcon> = {
  juripredictai: Brain,
  'nk-deliveri': Truck,
  webaudit: ShieldCheck,
  ciento: Building2,
  edumanager: GraduationCap,
};

/** Real screenshot when one exists; otherwise an honest illustrated cover (never a fake screenshot). */
export function ProjectCover({ project, eager = false }: { project: Project; eager?: boolean }) {
  if (project.image) {
    return (
      <img
        className="project-cover__img"
        src={project.image}
        alt={project.imageAlt ?? `Screenshot of ${project.name}`}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        width={1200}
        height={750}
      />
    );
  }
  const Icon = icons[project.id] ?? Code2;
  return (
    <div className="project-cover__placeholder" data-project={project.id}>
      <span className="project-cover__icon" aria-hidden="true">
        <Icon size={40} />
      </span>
      <span className="project-cover__label">{project.tagline}</span>
      <span className="sr-only">No public screenshot available yet.</span>
    </div>
  );
}
