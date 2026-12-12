import { useEffect, useRef } from 'react';
import { CheckCircle2, ExternalLink, X } from 'lucide-react';
import type { Project } from '../types';
import { ChipList, StatusBadge } from './ui/Badges';
import { GithubIcon } from './ui/Icon';
import { ProjectCover } from './ProjectCover';

interface Props {
  project: Project | null;
  onClose: () => void;
}

/** Detailed project view built on the native <dialog> element (focus trap, Esc and inert background for free). */
export function ProjectDialog({ project, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = 'hidden';
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const handleClose = () => {
      // The `close` event is dispatched asynchronously: if another project re-opened
      // the dialog in the meantime (e.g. a deep link right after Esc), ignore it.
      if (dialog.open) return;
      document.body.style.overflow = '';
      onClose();
    };
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onClick={(e) => {
        // Click on the backdrop (outside the panel) closes the dialog.
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      {project && (
        <div className="project-dialog__panel">
          <button type="button" className="icon-btn project-dialog__close" aria-label="Close project details" onClick={() => ref.current?.close()}>
            <X size={20} aria-hidden="true" />
          </button>

          <div className="project-cover project-cover--dialog">
            <ProjectCover project={project} eager />
          </div>

          <div className="project-dialog__body">
            <div className="project-dialog__meta">
              <StatusBadge status={project.status} />
              <span className="project-card__category">{project.categories.join(' · ')}</span>
            </div>
            <h2 id="project-dialog-title" className="project-dialog__title">
              {project.name}
            </h2>
            <p className="project-card__tagline">{project.tagline}</p>
            {project.role && <p className="project-dialog__role">{project.role}</p>}

            {project.description.map((p) => (
              <p key={p.slice(0, 24)} className="project-dialog__text">
                {p}
              </p>
            ))}

            <h3 className="project-dialog__subtitle">Key features</h3>
            <ul className="project-dialog__features">
              {project.features.map((f) => (
                <li key={f}>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <h3 className="project-dialog__subtitle">Tech stack</h3>
            <ChipList items={project.stack} label={`Tech stack of ${project.name}`} />

            <div className="project-dialog__actions">
              {project.liveUrl && (
                <a className="btn btn--primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <span>Live Demo</span>
                  <ExternalLink size={16} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              {project.sourceUrl && (
                <a className="btn btn--secondary" href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
                  <GithubIcon size={16} />
                  <span>Source Code</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              {!project.liveUrl && !project.sourceUrl && (
                <p className="project-card__private">No public demo or repository is available yet.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
