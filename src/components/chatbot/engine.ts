import { certifications } from '../../data/certifications';
import { education } from '../../data/education';
import { experiences } from '../../data/experience';
import { navItems, profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { skillGroups } from '../../data/skills';
import type { SectionId } from '../../types';

/**
 * Rule-based portfolio assistant. It answers only from src/data, so it can never
 * contradict the page. No external AI service is called.
 */
export interface BotReply {
  text: string;
  chips: string[];
  navigate?: SectionId;
}

export const DEFAULT_CHIPS = ['About', 'Experience', 'Projects', 'Skills', 'Certifications', 'Contact'];

type Topic = Exclude<SectionId, 'home'> | 'greet' | 'thanks' | 'help' | 'cv' | 'email' | 'github' | 'linkedin';

const RULES: [Topic, RegExp][] = [
  ['cv', /\b(cv|resume|résumé|curriculum)\b/],
  ['email', /\b(e-?mail|mail)\b/],
  ['github', /\b(github|repos?|repositor(y|ies)|source code)\b/],
  ['linkedin', /\blinkedin\b/],
  ['certifications', /\b(certif\w*|credentials?|badges?|tryhackme|freecodecamp|coursera)\b/],
  ['education', /\b(education|study|studies|university|inuka|codepath|school|degree|fellowships?)\b/],
  ['experience', /\b(experiences?|jobs?|work|roles?|positions?|career|byteforce|ciento|internships?)\b/],
  ['projects', /\b(projects?|juripredict\w*|nk deliveri|edumanager|webaudit|demos?)\b/],
  ['skills', /\b(skills?|stack|tech|technolog\w*|languages?|react|python|typescript|security|soc|blue team)\b/],
  ['contact', /\b(contact|reach|hire|available|availability|messages?|talk|touch)\b/],
  ['about', /\b(about|who|yourself|profile|bio|background|objective)\b/],
  ['greet', /\b(hello|hi|hey|bonjour|salut|good (morning|afternoon|evening))\b/],
  ['thanks', /\b(thanks?|thank you|merci)\b/],
  ['help', /\b(help|what can you do|options|commands)\b/],
];

const sectionLabel = (id: SectionId) => navItems.find((n) => n.id === id)?.label ?? id;

export function reply(input: string): BotReply {
  const q = input.toLowerCase().trim();
  const topic = RULES.find(([, re]) => re.test(q))?.[0];

  switch (topic) {
    case 'greet':
      return {
        text: `Hi! I'm the portfolio assistant of **${profile.name}**. Ask me about ${profile.shortName}'s experience, projects, skills or how to get in touch.`,
        chips: DEFAULT_CHIPS,
      };
    case 'thanks':
      return { text: 'You are welcome! Anything else you would like to know?', chips: ['Projects', 'Contact'] };
    case 'help':
      return {
        text: 'I can summarize any part of this portfolio and take you there. Try **"Which skills?"**, **"Show me the projects"** or **"How can I get in touch?"**.',
        chips: DEFAULT_CHIPS,
      };
    case 'about':
      return {
        text: `**${profile.name}** — ${profile.roles.join(' · ')}.\n\n${profile.about.background[0]}`,
        chips: ['Experience', 'Projects', 'Contact'],
        navigate: 'about',
      };
    case 'experience':
      return {
        text: `**Professional experience:**\n${experiences
          .map((e) => `• **${e.role}** — ${e.organization} (${e.start} – ${e.end})`)
          .join('\n')}`,
        chips: ['Projects', 'Education'],
        navigate: 'experience',
      };
    case 'projects':
      return {
        text: `**Projects:**\n${projects.map((p) => `• **${p.name}** — ${p.tagline} (${p.status})`).join('\n')}`,
        chips: ['Skills', 'Contact'],
        navigate: 'projects',
      };
    case 'skills':
      return {
        text: skillGroups.map((g) => `**${g.title}:** ${g.items.join(', ')}`).join('\n'),
        chips: ['Projects', 'Certifications'],
        navigate: 'skills',
      };
    case 'certifications':
      return {
        text: `**Certifications:**\n${certifications.map((c) => `• ${c.title} — ${c.issuer} (${c.issued})`).join('\n')}`,
        chips: ['Education', 'Skills'],
        navigate: 'certifications',
      };
    case 'education':
      return {
        text: education.map((e) => `• **${e.institution}** — ${e.program} (${e.start} – ${e.end})`).join('\n'),
        chips: ['Certifications', 'Experience'],
        navigate: 'education',
      };
    case 'cv':
      return { text: `You can download the CV here: [Download CV](${profile.cvUrl})`, chips: ['Contact'] };
    case 'email':
      return { text: `Email: [${profile.email}](mailto:${profile.email})`, chips: ['Contact'], navigate: 'contact' };
    case 'github':
      return { text: 'GitHub: [github.com/hack509](https://github.com/hack509)', chips: ['Projects'] };
    case 'linkedin': {
      const li = profile.socials.find((s) => s.icon === 'linkedin');
      return { text: `LinkedIn: [View profile](${li?.href ?? ''})`, chips: ['Contact'] };
    }
    case 'contact':
      return {
        text: `The best way is the contact form on this page, or email [${profile.email}](mailto:${profile.email}). Taking you to **${sectionLabel('contact')}**.`,
        chips: ['Projects'],
        navigate: 'contact',
      };
    default:
      return {
        text: "Sorry, I didn't get that. Try one of these topics:",
        chips: DEFAULT_CHIPS,
      };
  }
}
