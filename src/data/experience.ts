import type { Experience } from '../types';

/** Most recent first. Only facts provided by Jhonsley — no invented achievements. */
export const experiences: Experience[] = [
  {
    id: 'byteforce',
    role: 'CEO & Founder',
    organization: 'ByteForce',
    context: 'JuriPredictAI',
    type: 'Independent',
    start: 'December 2026',
    end: 'Present',
    location: 'Haiti',
    description:
      'ByteForce is a technology initiative focused on software, embedded systems and artificial intelligence. Its flagship product, JuriPredictAI, is a LegalTech solution dedicated to exploiting and analyzing legal information.',
    skills: ['Software Development', 'Embedded Systems', 'Artificial Intelligence', 'Product Development'],
    url: 'https://2026-byteforce.vercel.app/',
    projectId: 'juripredictai',
  },
  {
    id: 'ciento',
    role: 'Head of Web Development',
    organization: 'CIENTO IMMOBILIER',
    type: 'Internship',
    start: 'November 2026',
    end: 'Present',
    location: 'Remote',
    description:
      'CIENTO IMMOBILIER is a real estate company based in Haiti, providing services related to buying, selling, and renting properties, including houses, apartments, offices, land, warehouses, and commercial spaces.',
    skills: ['TypeScript', 'Tailwind CSS', 'React.js', 'Web Application Development'],
    url: 'https://cientoimmobilier.com/',
    projectId: 'ciento',
  },
  {
    id: 'nk-deliveri',
    role: 'Project Lead Developer',
    organization: 'NK Deliveri',
    type: 'Fixed-term Contract',
    start: 'June 2026',
    end: 'Present',
    description:
      'Contributing to the development of a digital delivery platform designed to simplify food ordering and local delivery services in Haiti.',
    skills: ['Progressive Web Applications', 'Supabase', 'React.js', 'Software Development'],
    url: 'https://nkdeliveri.com/',
    projectId: 'nk-deliveri',
  },
  {
    id: 'edumanager',
    role: 'Project Lead Developer',
    organization: 'EduManager Pro',
    type: 'Independent',
    start: 'March 2026',
    end: 'Present',
    location: 'Haiti',
    description:
      'Developing an educational management platform designed to digitalize administrative and academic operations through an integrated ERP solution.',
    skills: ['Software Development', 'ERP Systems', 'Database Management', 'Web Development'],
    url: 'https://hack509.github.io/WebMarket_EduManager/',
    projectId: 'edumanager',
  },
];
