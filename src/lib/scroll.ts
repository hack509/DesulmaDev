const HEADER_OFFSET = 72;

/** Smooth-scrolls to a section, honours reduced motion and moves focus for keyboard/screen-reader users. */
export function scrollToSection(id: string, { focus = true }: { focus?: boolean } = {}) {
  const el = document.getElementById(id);
  if (!el) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const top = id === 'home' ? 0 : el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
  window.scrollTo({ top: Math.max(0, top), behavior: reduced ? 'auto' : 'smooth' });

  if (window.location.hash !== `#${id}`) {
    history.replaceState(null, '', id === 'home' ? window.location.pathname + window.location.search : `#${id}`);
  }

  if (focus) {
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  }
}
