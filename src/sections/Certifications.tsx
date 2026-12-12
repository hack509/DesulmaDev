import { useState } from 'react';
import { BadgeCheck, CalendarDays, Check, Copy, ExternalLink } from 'lucide-react';
import { certifications } from '../data/certifications';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Monogram } from '../components/ui/Badges';

function CopyId({ id, title }: { id: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(id);
      setCopied(true);
      setFailed(false);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setFailed(true);
    }
  };

  return (
    <button
      type="button"
      className={`copy-btn ${copied ? 'is-copied' : ''}`}
      onClick={copy}
      aria-label={copied ? `Credential ID of ${title} copied` : `Copy credential ID of ${title}`}
      title={failed ? 'Copy failed — select the ID manually' : 'Copy credential ID'}
    >
      {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
      <span className="copy-btn__text" aria-live="polite">
        {copied ? 'Copied' : failed ? 'Copy failed' : 'Copy'}
      </span>
    </button>
  );
}

export function Certifications() {
  return (
    <section id="certifications" className="section" aria-labelledby="certifications-title">
      <div className="container">
        <SectionHeading
          id="certifications-title"
          eyebrow="Certifications"
          title="Licenses & certifications"
          description="Credentials earned across cybersecurity, web development, problem solving and AI."
        />

        <ul className="cert-grid">
          {certifications.map((cert) => (
            <li key={cert.id} data-reveal>
              <article className="card cert-card" style={{ '--cert-accent': cert.accent } as React.CSSProperties}>
                <header className="cert-card__header">
                  <Monogram text={cert.monogram} accent={cert.accent} size="lg" />
                  <div>
                    <h3 className="cert-card__title">{cert.title}</h3>
                    <p className="cert-card__issuer">{cert.issuer}</p>
                  </div>
                </header>

                <dl className="cert-card__details">
                  <div>
                    <dt>
                      <CalendarDays size={14} aria-hidden="true" /> Issued
                    </dt>
                    <dd>{cert.issued}</dd>
                  </div>
                  {cert.expires && (
                    <div>
                      <dt>Expires</dt>
                      <dd>{cert.expires}</dd>
                    </div>
                  )}
                  <div className="cert-card__id">
                    <dt>Credential ID</dt>
                    <dd>
                      <code>{cert.credentialId}</code>
                      <CopyId id={cert.credentialId} title={cert.title} />
                    </dd>
                  </div>
                </dl>

                <footer className="cert-card__footer">
                  <span className="cert-card__domain">
                    <BadgeCheck size={15} aria-hidden="true" /> {cert.domain}
                  </span>
                  {cert.verifyUrl && (
                    <a className="text-link" href={cert.verifyUrl} target="_blank" rel="noopener noreferrer">
                      Verify credential <ExternalLink size={14} aria-hidden="true" />
                      <span className="sr-only"> for {cert.title} (opens in a new tab)</span>
                    </a>
                  )}
                </footer>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
