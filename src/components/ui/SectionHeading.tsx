import type { ReactNode } from 'react';

interface Props {
  id: string;
  eyebrow: string;
  title: string;
  description?: ReactNode;
  align?: 'start' | 'center';
}

export function SectionHeading({ id, eyebrow, title, description, align = 'start' }: Props) {
  return (
    <header className={`section-heading section-heading--${align}`} data-reveal>
      <p className="eyebrow">
        <span aria-hidden="true">{'//'}</span> {eyebrow}
      </p>
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {description && <p className="section-lead">{description}</p>}
    </header>
  );
}
