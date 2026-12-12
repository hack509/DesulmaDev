import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'md' | 'sm';

interface Common {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconPosition?: 'start' | 'end';
  children: ReactNode;
}

function classes(variant: Variant, size: Size, extra?: string) {
  return ['btn', `btn--${variant}`, size === 'sm' ? 'btn--sm' : '', extra ?? ''].filter(Boolean).join(' ');
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'end',
  className,
  children,
  type = 'button',
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={classes(variant, size, className)} {...rest}>
      {iconPosition === 'start' && icon}
      <span>{children}</span>
      {iconPosition === 'end' && icon}
    </button>
  );
}

/** Anchor styled as a button. External links automatically open in a new tab safely. */
export function ButtonLink({
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'end',
  className,
  children,
  href,
  external,
  ...rest
}: Common & AnchorHTMLAttributes<HTMLAnchorElement> & { external?: boolean }) {
  const isExternal = external ?? /^https?:\/\//.test(href ?? '');
  return (
    <a
      href={href}
      className={classes(variant, size, className)}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {iconPosition === 'start' && icon}
      <span>{children}</span>
      {iconPosition === 'end' && icon}
      {isExternal && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
