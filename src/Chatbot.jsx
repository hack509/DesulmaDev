import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Bot, ChevronRight } from 'lucide-react';

// ─────────────────────────────────────────────
//  KNOWLEDGE BASE — tout le contenu du portfolio
// ─────────────────────────────────────────────
const KB = {
  identity: {
    name: 'DESULMA Jhonsley',
    role: 'Software Engineer & Tech Entrepreneur',
    focus: 'AI, Robotics, Cybersecurity, Web Development',
    location: 'Delmas 75, Zone Siloé, Haïti',
    email: 'desulmajohnsley@gmail.com',
    phone: '+(509) 4144 4671',
    linkedin: 'https://www.linkedin.com/in/jhonsley-desulma-678359367',
    github: 'https://github.com/hack509',
    company: 'Ethique Lab Service',
    companyUrl: 'https://ethiqueservice.netlify.app/',
    disponible: true,
  },
  about: `Professionnel de la technologie et entrepreneur déterminé. Jhonsley est un autodidacte rigoureux avec une vision transversale de la tech alliant flexibilité, rigueur et excellence. Il est actif dans la communauté tech haïtienne via le Coding Club Haïti et Kids Tech Summer — pour démocratiser la programmation et la robotique. Il a entre 1 et 3 ans d'expérience et a réalisé plus de 10 projets.`,
  skills: [
    { cat: 'Software Development', items: ['Web Development', 'React.js', 'Node.js', 'Python', 'JavaScript', 'Software Engineering', 'C/C++'] },
    { cat: 'AI & Innovation', items: ['Artificial Intelligence', 'Robotics Construction', 'Embedded Systems', 'Automation', 'Problem Solving', 'Digital Innovation'] },
    { cat: 'Databases & Cybersecurity', items: ['Cybersecurity & Ethical Hacking', 'SQL & Relational Databases', 'PostgreSQL', 'SQLite', 'Network Administration', 'Vulnerability Assessment'] },
    { cat: 'Entrepreneurship & Impact', items: ['Tech for Social Impact', 'Technology Entrepreneurship', 'Team Leadership', 'UI/UX & Digital Branding', 'Community Technology Training'] },
    { cat: 'Dev Tools & Practices', items: ['Git & Version Control', 'Testing & QA', 'Code Review', 'Design Patterns', 'Agile Methodology', 'API Development'] },
  ],
  projects: [
    { title: 'Autonomous Robotics Car', tech: 'Arduino, C++, Robotics', desc: 'Robot autonome basé sur Arduino avec capteurs ultrasons pour l\'évitement d\'obstacles et navigation autonome.' },
    { title: 'Smart Task Manager', tech: 'Python, SQLite, Git', desc: 'Application de gestion de tâches backend intelligente avec priorisation dynamique et rappels planifiés.' },
    { title: 'Cybersecurity Capstone', tech: 'Cybersecurity, Ethical Hacking, Audit', desc: 'Évaluation complète de vulnérabilités réseau : analyse des vecteurs d\'attaque, audit de ports et recommandations de remédiation.' },
    { title: 'Ethical Lab Service', tech: 'React, CSS, SEO, Branding', desc: 'Site vitrine officiel et identité de marque pour Ethical Lab Service avec optimisation SEO et accessibilité numérique.' },
    { title: 'EduManager Pro', tech: 'React, Node.js, PostgreSQL, REST API', desc: 'Plateforme scolaire complète pour gérer inscriptions, notes, présences et communications via un dashboard intuitif.' },
    { title: 'TransiGo', tech: 'React Native, Maps API, Node.js', desc: 'Application de mobilité urbaine avec géolocalisation temps réel et planification d\'itinéraires intelligente.' },
  ],
  experience: [
    { role: 'Founder & Lead Developer', company: 'Ethique Lab Service', date: 'Avril 2026 – Présent', type: 'Pro' },
    { role: 'Développeur Web', company: 'Ciento-Immobilier', date: '1 mois', type: 'Pro' },
    { role: 'Freelance Web Developer', company: 'Self-Employed (Remote)', date: 'Avril 2026 – Présent', type: 'Pro' },
    { role: 'Technical Program Collaborator', company: 'Coding Club Haïti', date: 'Mars 2026 – Présent', type: 'Community' },
    { role: 'Coordonnateur & Formateur', company: 'Coding Club Gonaives', date: 'Période de 3 mois', type: 'Community' },
    { role: 'Founder & CEO', company: 'Kids Tech Summer', date: 'Saisonnier', type: 'Community' },
  ],
  education: [
    { degree: 'Legal Sciences Student', school: 'Université d\'État d\'Haïti', year: 'En Cours' },
    { degree: 'Apprentissage Autodidacte', school: 'Autodidacte Passionné', year: 'Continu' },
  ],
  certifications: [
    'Cybersecurity Specialist — UniQ / Akademi',
    'Responsive Web Design — FreeCodeCamp',
    'Python Programming — Le Wagon & SoloLearn',
    'Web Development — CodePath & SoloLearn',
    'Robotique Pratique — Hector Fondation',
  ],
};

// ─────────────────────────────────────────────
//  INTENT DETECTION — pattern matching
// ─────────────────────────────────────────────
function detectIntent(msg) {
  const m = msg.toLowerCase().trim();

  // Navigation intents
  if (/\b(accueil|hero|home|début|start)\b/.test(m)) return { type: 'navigate', section: 'hero' };
  if (/\b(propos|about|qui|profil|presentation|présentation|bio)\b/.test(m)) return { type: 'navigate', section: 'about' };
  if (/\b(compétences?|skills?|stack|technolog|langages?|savoir-faire)\b/.test(m)) return { type: 'navigate', section: 'skills' };
  if (/\b(projets?|projects?|réalisations?|portfolio|travaux)\b/.test(m)) return { type: 'navigate', section: 'projects' };
  if (/\b(expériences?|experience|emploi|travail|postes?|career|boulot)\b/.test(m)) return { type: 'navigate', section: 'experience' };
  if (/\b(formation|education|études?|diplôme|certif|apprentissage)\b/.test(m)) return { type: 'navigate', section: 'education' };
  if (/\b(contact|message|écrire|email|joindre|contacter)\b/.test(m)) return { type: 'navigate', section: 'contact' };

  // Summary intents
  if (/\b(résume?|summarize?|décris?|présente?-?moi|qui est|tell me about)\b.*\b(jhonsley|toi|lui|profil|about)\b/.test(m)
    || /\b(présente?-?toi|qui es-?tu|qui est-?il)\b/.test(m)) return { type: 'summary', topic: 'about' };
  if (/\b(résume?|liste?|quelles?|quels?|parle)\b.*\b(compétences?|skills?|technolog)\b/.test(m)
    || /\b(il sait|il peut|il maîtrise)\b/.test(m)) return { type: 'summary', topic: 'skills' };
  if (/\b(résume?|liste?|parle|décris?)\b.*\b(projets?|réalisations?)\b/.test(m)) return { type: 'summary', topic: 'projects' };
  if (/\b(résume?|liste?|parle|décris?)\b.*\b(expériences?|emploi|travail)\b/.test(m)) return { type: 'summary', topic: 'experience' };
  if (/\b(certif|formation|diplôme|études)\b/.test(m)) return { type: 'summary', topic: 'education' };

  // Contact intents
  if (/\b(email|mail|courriel|adresse)\b/.test(m)) return { type: 'info', topic: 'email' };
  if (/\b(téléphone|phone|numéro|appeler)\b/.test(m)) return { type: 'info', topic: 'phone' };
  if (/\b(linkedin)\b/.test(m)) return { type: 'info', topic: 'linkedin' };
  if (/\b(github|code|repo)\b/.test(m)) return { type: 'info', topic: 'github' };
  if (/\b(disponible|dispo|disponibilité|embauche|recruter|hire)\b/.test(m)) return { type: 'info', topic: 'disponible' };
  if (/\b(localisation|pays|ville|adresse|haïti|delmas)\b/.test(m)) return { type: 'info', topic: 'location' };
  if (/\b(entreprise|startup|société|ethique lab)\b/.test(m)) return { type: 'info', topic: 'company' };

  // Greetings
  if (/\b(bonjour|salut|hello|hi|bonsoir|hey|coucou|allo)\b/.test(m)) return { type: 'greet' };
  if (/\b(merci|thanks?|thank you)\b/.test(m)) return { type: 'thanks' };
  if (/\b(aide|help|que peux-?tu|que sais-?tu|commandes?|options?)\b/.test(m)) return { type: 'help' };

  return { type: 'unknown' };
}

// ─────────────────────────────────────────────
//  RESPONSE GENERATOR
// ─────────────────────────────────────────────
function generateResponse(intent) {
  switch (intent.type) {
    case 'greet':
      return {
        text: `👋 Bonjour ! Je suis **J.AI**, l'assistant virtuel de Jhonsley.\n\nJe peux vous aider à naviguer sur le portfolio, vous résumer ses compétences, projets, expériences et bien plus. Que souhaitez-vous savoir ?`,
        chips: ['🧑 À propos', '🛠️ Compétences', '🚀 Projets', '💼 Expérience', '📩 Contact'],
      };

    case 'help':
      return {
        text: `Voici ce que je peux faire :\n\n📌 **Naviguer** — "Aller aux projets", "montre l'expérience"\n📋 **Résumer** — "Résume les compétences", "liste les projets"\n📞 **Contact** — "Email de Jhonsley", "son LinkedIn"\n✅ **Disponibilité** — "Est-il disponible ?"\n\nEssayez l'un des boutons ci-dessous :`,
        chips: ['🧑 À propos', '🛠️ Compétences', '🚀 Projets', '💼 Expérience', '📩 Contact'],
      };

    case 'thanks':
      return {
        text: `Avec plaisir ! 😊 N'hésitez pas si vous avez d'autres questions sur le portfolio de Jhonsley.`,
        chips: ['🧑 À propos', '🚀 Projets', '📩 Contact'],
      };

    case 'navigate':
      const sectionLabels = {
        hero: 'Accueil', about: 'À Propos', skills: 'Compétences',
        projects: 'Projets', experience: 'Expérience', education: 'Formation', contact: 'Contact',
      };
      scrollToSection(intent.section);
      return {
        text: `✅ Je vous emmène vers la section **${sectionLabels[intent.section]}** !`,
        chips: ['🧑 À propos', '🛠️ Compétences', '🚀 Projets', '💼 Expérience', '📩 Contact'],
      };

    case 'summary':
      return getSummary(intent.topic);

    case 'info':
      return getInfo(intent.topic);

    default:
      return {
        text: `Je n'ai pas bien compris votre question. 🤔\n\nEssayez de me demander par exemple :\n- "Quels sont ses projets ?"\n- "Résume ses compétences"\n- "Son email ?"`,
        chips: ['❓ Aide', '🧑 À propos', '🚀 Projets', '📩 Contact'],
      };
  }
}

function getSummary(topic) {
  switch (topic) {
    case 'about':
      return {
        text: `🧑‍💻 **Jhonsley Desulma** est un ingénieur logiciel et entrepreneur tech haïtien.\n\n${KB.about}\n\n📍 Basé à Haïti | 🏢 Fondateur d'**Ethique Lab Service**`,
        chips: ['🛠️ Ses compétences', '🚀 Ses projets', '📩 Le contacter'],
        navigate: 'about',
      };
    case 'skills':
      const skillText = KB.skills.map(s => `**${s.cat}**\n${s.items.slice(0, 3).join(', ')}...`).join('\n\n');
      return {
        text: `🛠️ **Compétences clés de Jhonsley :**\n\n${skillText}`,
        chips: ['📂 Ses projets', '💼 Son expérience', '🛠️ Voir les compétences'],
        navigate: 'skills',
      };
    case 'projects':
      const projText = KB.projects.map((p, i) => `**${i + 1}. ${p.title}**\n${p.desc}`).join('\n\n');
      return {
        text: `🚀 **6 projets notables :**\n\n${projText}`,
        chips: ['💼 Son expérience', '📩 Le contacter', '🚀 Voir les projets'],
        navigate: 'projects',
      };
    case 'experience':
      const expPro = KB.experience.filter(e => e.type === 'Pro');
      const expCom = KB.experience.filter(e => e.type === 'Community');
      return {
        text: `💼 **Expérience Professionnelle :**\n${expPro.map(e => `• **${e.role}** — ${e.company} (${e.date})`).join('\n')}\n\n🤝 **Engagements Communautaires :**\n${expCom.map(e => `• **${e.role}** — ${e.company} (${e.date})`).join('\n')}`,
        chips: ['🎓 Sa formation', '🚀 Ses projets', '💼 Voir l\'expérience'],
        navigate: 'experience',
      };
    case 'education':
      const certText = KB.certifications.map(c => `• ${c}`).join('\n');
      return {
        text: `🎓 **Formation :**\n• Legal Sciences — Université d'État d'Haïti (En cours)\n• Autodidacte passionné (Continu)\n\n📜 **Certifications :**\n${certText}`,
        chips: ['💼 Son expérience', '🛠️ Ses compétences', '🎓 Voir la formation'],
        navigate: 'education',
      };
    default:
      return { text: 'Désolé, je n\'ai pas cette information.', chips: [] };
  }
}

function getInfo(topic) {
  switch (topic) {
    case 'email':
      return { text: `📧 **Email de Jhonsley :**\n[desulmajohnsley@gmail.com](mailto:desulmajohnsley@gmail.com)`, chips: ['📞 Son téléphone', '💼 LinkedIn', '📩 Section Contact'], navigate: 'contact' };
    case 'phone':
      return { text: `📞 **Téléphone :**\n+(509) 4144 4671`, chips: ['📧 Son email', '💼 LinkedIn', '📩 Section Contact'], navigate: 'contact' };
    case 'linkedin':
      return { text: `💼 **LinkedIn de Jhonsley :**\n[Voir le profil](${KB.identity.linkedin})`, chips: ['🐙 GitHub', '📧 Son email', '📩 Contact'] };
    case 'github':
      return { text: `🐙 **GitHub de Jhonsley :**\n[github.com/hack509](${KB.identity.github})`, chips: ['💼 LinkedIn', '🚀 Ses projets', '📩 Contact'] };
    case 'disponible':
      return { text: `✅ **Jhonsley est actuellement disponible** pour de nouveaux projets !\n\nQue ce soit pour du développement web, de l'IA, de la cybersécurité ou une collaboration — n'hésitez pas à le contacter.`, chips: ['📧 Son email', '📩 Section Contact', '🚀 Ses projets'] };
    case 'location':
      return { text: `📍 **Localisation :**\nDelmas 75, Zone Siloé, **Haïti**\n\nJhonsley travaille également en **remote** sur des projets internationaux.`, chips: ['📧 Son email', '📩 Contact'] };
    case 'company':
      return { text: `🏢 **Jhonsley est le Founder & Lead Developer d'[Ethique Lab Service](${KB.identity.companyUrl})**\n\nUne startup tech haïtienne spécialisée dans le développement web, les solutions SaaS, l'IA et la cybersécurité.`, chips: ['🚀 Ses projets', '💼 Son expérience'] };
    default:
      return { text: 'Information non disponible.', chips: [] };
  }
}

// ─────────────────────────────────────────────
//  NAVIGATION HELPER
// ─────────────────────────────────────────────
function scrollToSection(sectionId) {
  const el = document.getElementById(sectionId);
  if (el) {
    const yOffset = -80;
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
}

// ─────────────────────────────────────────────
//  CHIP → QUERY MAPPING
// ─────────────────────────────────────────────
const CHIP_MAP = {
  '🧑 À propos': 'Présente-moi Jhonsley',
  '🛠️ Compétences': 'Quelles sont ses compétences ?',
  '🛠️ Ses compétences': 'Quelles sont ses compétences ?',
  '🚀 Projets': 'Liste ses projets',
  '🚀 Ses projets': 'Liste ses projets',
  '💼 Expérience': 'Résume son expérience professionnelle',
  '💼 Son expérience': 'Résume son expérience professionnelle',
  '📩 Contact': 'Comment le contacter ?',
  '📩 Le contacter': 'Comment le contacter ?',
  '📩 Section Contact': 'Comment le contacter ?',
  '❓ Aide': 'aide',
  '🎓 Sa formation': 'Quelle est sa formation ?',
  '🎓 Voir la formation': 'Voir la formation',
  '📋 Résumer': 'Résume tout le profil',
  '📂 Ses projets': 'Liste ses projets',
  '📧 Son email': 'Quel est son email ?',
  '📞 Son téléphone': 'Quel est son téléphone ?',
  '💼 LinkedIn': 'Son LinkedIn ?',
  '🐙 GitHub': 'Son GitHub ?',
  '🛠️ Voir les compétences': 'Voir les compétences',
  '🚀 Voir les projets': 'Voir les projets',
  '💼 Voir l\'expérience': 'Voir l\'expérience',
};

// ─────────────────────────────────────────────
//  MESSAGE RENDERER — Markdown basique
// ─────────────────────────────────────────────
function renderMarkdown(text) {
  // Bold **text**
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|\n)/g);
  return parts.map((part, i) => {
    if (part === '\n') return <br key={i} />;
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      return <a key={i} href={linkMatch[2]} target="_blank" rel="noopener noreferrer" className="chat-link">{linkMatch[1]}</a>;
    }
    return <span key={i}>{part}</span>;
  });
}

// ─────────────────────────────────────────────
//  INITIAL WELCOME MESSAGE
// ─────────────────────────────────────────────
const WELCOME_MSG = {
  id: 0,
  role: 'bot',
  text: `👋 Bonjour ! Je suis **J.AI**, l'assistant virtuel de Jhonsley.\n\nJe connais tout son portfolio. Posez-moi une question ou choisissez une option ci-dessous.`,
  chips: ['🧑 À propos', '🛠️ Compétences', '🚀 Projets', '💼 Expérience', '🎓 Sa formation', '📩 Contact'],
};

// ─────────────────────────────────────────────
//  MAIN CHATBOT COMPONENT
// ─────────────────────────────────────────────
export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MSG]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasNewMsg, setHasNewMsg] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const msgId = useRef(1);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => inputRef.current?.focus(), 300);
      setHasNewMsg(false);
    }
  }, [messages, isOpen]);

  // Show notification bubble after a delay if closed
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen) setHasNewMsg(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const addBotMessage = (response) => {
    setIsTyping(true);
    // Navigate if needed
    if (response.navigate) {
      scrollToSection(response.navigate);
    }
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: msgId.current++,
        role: 'bot',
        text: response.text,
        chips: response.chips || [],
      }]);
    }, 700 + Math.random() * 400);
  };

  const handleSend = (text) => {
    const query = (text || inputValue).trim();
    if (!query) return;

    setMessages(prev => [...prev, { id: msgId.current++, role: 'user', text: query }]);
    setInputValue('');

    const intent = detectIntent(query);
    const response = generateResponse(intent);
    addBotMessage(response);
  };

  const handleChipClick = (chip) => {
    const query = CHIP_MAP[chip] || chip;
    handleSend(query);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating toggle button */}
      <button
        className={`chatbot-toggle ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(o => !o)}
        aria-label="Ouvrir l'assistant"
        id="chatbot-toggle-btn"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
        {!isOpen && hasNewMsg && <span className="chatbot-badge">1</span>}
      </button>

      {/* Chat window */}
      <div className={`chatbot-window ${isOpen ? 'open' : ''}`} role="dialog" aria-label="Assistant virtuel J.AI">
        {/* Header */}
        <div className="chatbot-header">
          <div className="chatbot-avatar-wrap">
            <div className="chatbot-avatar">
              <Bot size={18} />
            </div>
            <div className="chatbot-online-dot" />
          </div>
          <div className="chatbot-header-info">
            <span className="chatbot-name">J.AI Assistant</span>
            <span className="chatbot-status">En ligne • Connait tout le portfolio</span>
          </div>
          <button className="chatbot-close-btn" onClick={() => setIsOpen(false)} aria-label="Fermer">
            <X size={18} />
          </button>
        </div>

        {/* Messages */}
        <div className="chatbot-messages" id="chatbot-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`chat-msg-wrap ${msg.role}`}>
              {msg.role === 'bot' && (
                <div className="chat-bot-avatar"><Bot size={13} /></div>
              )}
              <div className={`chat-bubble ${msg.role}`}>
                <p className="chat-text">{renderMarkdown(msg.text)}</p>
                {msg.chips && msg.chips.length > 0 && (
                  <div className="chat-chips">
                    {msg.chips.map((chip, i) => (
                      <button key={i} className="chat-chip" onClick={() => handleChipClick(chip)}>
                        {chip}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="chat-msg-wrap bot">
              <div className="chat-bot-avatar"><Bot size={13} /></div>
              <div className="chat-bubble bot typing-bubble">
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick nav shortcuts */}
        <div className="chatbot-nav-shortcuts">
          {['À propos', 'Compétences', 'Projets', 'Contact'].map(s => (
            <button
              key={s}
              className="chat-nav-pill"
              onClick={() => {
                const map = { 'À propos': 'about', 'Compétences': 'skills', 'Projets': 'projects', 'Contact': 'contact' };
                scrollToSection(map[s]);
                addBotMessage({ text: `✅ Vous êtes sur la section **${s}** !`, chips: [] });
              }}
            >
              <ChevronRight size={10} />
              {s}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="chatbot-input-area">
          <input
            ref={inputRef}
            className="chatbot-input"
            type="text"
            placeholder="Posez une question..."
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            id="chatbot-input"
            aria-label="Message pour l'assistant"
          />
          <button
            className="chatbot-send-btn"
            onClick={() => handleSend()}
            disabled={!inputValue.trim()}
            aria-label="Envoyer"
            id="chatbot-send-btn"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </>
  );
}
