import type { SkillGroup } from '../types';

/** No proficiency percentages on purpose — they are arbitrary and unverifiable. */
export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Accessible, responsive interfaces and component-driven web applications.',
    icon: 'layout',
    items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React.js', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Server-side logic, APIs and application services.',
    icon: 'server',
    items: ['Python', 'Flask', 'Node.js', 'NestJS', 'REST APIs'],
  },
  {
    id: 'data',
    title: 'Database & Infrastructure',
    description: 'Relational data modelling and managed backend platforms.',
    icon: 'database',
    items: ['PostgreSQL', 'Supabase', 'Firebase', 'Database Administration'],
  },
  {
    id: 'security',
    title: 'Cybersecurity',
    description: 'Defensive security foundations with a Blue Team / SOC orientation.',
    icon: 'shield',
    items: [
      'Network Security',
      'Vulnerability Assessment',
      'Penetration Testing Fundamentals',
      'Threat Detection',
      'Incident Response',
      'Blue Team',
      'SOC Fundamentals',
    ],
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    description: 'Applying AI models and retrieval techniques inside real products.',
    icon: 'brain',
    items: [
      'Machine Learning Fundamentals',
      'Retrieval-Augmented Generation (RAG)',
      'AI Integration',
      'Prompt Engineering',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Environment',
    description: 'Day-to-day tooling for version control, containers and AI-assisted development.',
    icon: 'wrench',
    items: ['Git', 'GitHub', 'Docker', 'VS Code', 'Cursor', 'Codex', 'Claude'],
  },
];
