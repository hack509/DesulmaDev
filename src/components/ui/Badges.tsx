import type { ProjectStatus } from '../../types';

export function Chip({ children }: { children: React.ReactNode }) {
  return <span className="chip">{children}</span>;
}

export function ChipList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className="chip-list" aria-label={label}>
      {items.map((item) => (
        <li key={item}>
          <Chip>{item}</Chip>
        </li>
      ))}
    </ul>
  );
}

const statusClass: Record<ProjectStatus, string> = {
  Completed: 'status--done',
  'In Progress': 'status--progress',
  Research: 'status--research',
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className={`status ${statusClass[status]}`}>
      <span className="status__dot" aria-hidden="true" />
      <span className="sr-only">Status: </span>
      {status}
    </span>
  );
}

/** Neutral initials badge used where no official logo is available (no imitation of third-party brands). */
export function Monogram({ text, accent, size = 'md' }: { text: string; accent: string; size?: 'md' | 'lg' }) {
  return (
    <span className={`monogram monogram--${size}`} style={{ '--monogram-accent': accent } as React.CSSProperties} aria-hidden="true">
      {text}
    </span>
  );
}
