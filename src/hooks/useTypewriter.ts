import { useEffect, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

interface Options {
  typeMs?: number;
  deleteMs?: number;
  holdMs?: number;
}

/** Cycles through words with a typing effect. Static (first word) when reduced motion is requested. */
export function useTypewriter(words: string[], { typeMs = 70, deleteMs = 35, holdMs = 1800 }: Options = {}) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced || words.length === 0) return;
    const word = words[index % words.length] ?? '';

    let delay = deleting ? deleteMs : typeMs;
    if (!deleting && text === word) delay = holdMs;

    const timer = window.setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === '') {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, deleting, index, words, reduced, typeMs, deleteMs, holdMs]);

  return reduced ? (words[0] ?? '') : text;
}
