import { useEffect, useRef, useState } from 'react';
import { Bot, MessageCircle, Send, X } from 'lucide-react';
import { scrollToSection } from '../../lib/scroll';
import { DEFAULT_CHIPS, reply } from './engine';

interface Message {
  id: number;
  role: 'bot' | 'user';
  text: string;
  chips?: string[];
}

const WELCOME: Message = {
  id: 0,
  role: 'bot',
  text: "Hi! I'm the portfolio assistant. Ask me anything about this portfolio or pick a topic.",
  chips: DEFAULT_CHIPS,
};

/** Minimal, safe renderer: **bold**, [label](url) and line breaks only. */
function renderRich(text: string) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|\n)/g).map((part, i) => {
    if (part === '\n') return <br key={i} />;
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link && /^(https?:|mailto:|\/)/.test(link[2] ?? '')) {
      const external = link[2]!.startsWith('http');
      return (
        <a key={i} href={link[2]} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {link[1]}
        </a>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const nextId = useRef(1);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, typing]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Tuck the floating button away while the visitor reads (scrolls down); bring it back on scroll up.
  const [tucked, setTucked] = useState(false);
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        const nearBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 80;
        if (Math.abs(y - lastY) < 8) return;
        setTucked(y > lastY && y > 200 && !nearBottom);
        lastY = y;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const send = (raw: string) => {
    const text = raw.trim().slice(0, 300);
    if (!text || typing) return;
    setMessages((m) => [...m, { id: nextId.current++, role: 'user', text }]);
    setInput('');
    setTyping(true);
    const answer = reply(text);
    timer.current = window.setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { id: nextId.current++, role: 'bot', text: answer.text, chips: answer.chips }]);
      if (answer.navigate) scrollToSection(answer.navigate, { focus: false });
    }, 450);
  };

  return (
    <div className="chatbot">
      <div
        id="chatbot-panel"
        className={`chatbot__panel ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-label="Portfolio assistant"
        hidden={!open}
      >
        <header className="chatbot__header">
          <span className="chatbot__avatar" aria-hidden="true">
            <Bot size={18} />
          </span>
          <div>
            <p className="chatbot__name">Portfolio Assistant</p>
            <p className="chatbot__sub">Answers from this portfolio only</p>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close assistant"
            onClick={() => {
              setOpen(false);
              toggleRef.current?.focus();
            }}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </header>

        <div ref={listRef} className="chatbot__messages" role="log" aria-live="polite">
          {messages.map((m) => (
            <div key={m.id} className={`chatbot__msg chatbot__msg--${m.role}`}>
              <p className="chatbot__bubble">{renderRich(m.text)}</p>
              {m.chips && m.chips.length > 0 && (
                <div className="chatbot__chips">
                  {m.chips.map((c) => (
                    <button key={c} type="button" className="chatbot__chip" onClick={() => send(c)}>
                      {c}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          {typing && (
            <div className="chatbot__msg chatbot__msg--bot">
              <p className="chatbot__bubble chatbot__typing" aria-label="Assistant is typing">
                <span />
                <span />
                <span />
              </p>
            </div>
          )}
        </div>

        <form
          className="chatbot__form"
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
        >
          <label htmlFor="chatbot-input" className="sr-only">
            Ask the assistant
          </label>
          <input
            id="chatbot-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about skills, projects…"
            maxLength={300}
            autoComplete="off"
          />
          <button type="submit" className="icon-btn icon-btn--primary" aria-label="Send" disabled={!input.trim() || typing}>
            <Send size={16} aria-hidden="true" />
          </button>
        </form>
      </div>

      <button
        ref={toggleRef}
        type="button"
        className={`chatbot__toggle ${tucked && !open ? 'is-tucked' : ''}`}
        aria-expanded={open}
        aria-controls="chatbot-panel"
        aria-label={open ? 'Close portfolio assistant' : 'Open portfolio assistant'}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? <X size={22} aria-hidden="true" /> : <MessageCircle size={22} aria-hidden="true" />}
      </button>
    </div>
  );
}
