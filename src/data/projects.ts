import type { Project, ProjectCategory } from '../types';
import cientoImg from '../assets/images/projects/ciento.webp';
import edumanagerImg from '../assets/images/projects/edumanager.webp';
import juripredictImg from '../assets/images/projects/juripredictai.webp';
import nkDeliveriImg from '../assets/images/projects/nkdeliveri.webp';

/**
 * Links are only set when they were verified to exist (public repo / live site).
 * Projects without a public screenshot render a neutral illustrated cover instead of a fake image.
 */
export const projects: Project[] = [
  {
    id: 'juripredictai',
    name: 'JuriPredictAI',
    tagline: 'LegalTech · AI · RAG',
    summary:
      'A LegalTech solution dedicated to exploiting and analyzing legal information, built by ByteForce.',
    description: [
      'JuriPredictAI is the flagship product of ByteForce, a technology initiative founded by Jhonsley Desulma.',
      'The project explores how artificial intelligence — and Retrieval-Augmented Generation (RAG) in particular — can make legal information easier to search, exploit and analyze.',
    ],
    categories: ['Artificial Intelligence', 'Software Engineering'],
    status: 'In Progress',
    stack: ['Artificial Intelligence', 'RAG', 'Product Development'],
    features: [
      'Legal questions in French or Haitian Creole',
      'Answers grounded in the Constitution and the Penal Code, with cited articles',
      'Legal search across Haitian legal texts and resources',
      'Retrieval-Augmented Generation (RAG) applied to legal information',
    ],
    image: juripredictImg,
    imageAlt: 'Home page of JuriPredict AI, a legal research assistant for Haitian law',
    liveUrl: 'https://2026-byteforce.vercel.app/',
    featured: true,
    role: 'CEO & Founder — ByteForce',
  },
  {
    id: 'ciento',
    name: 'CIENTO IMMOBILIER',
    tagline: 'Real Estate Platform',
    summary:
      'Real estate platform for buying, selling and renting properties in Haiti — houses, apartments, offices, land, warehouses and commercial spaces.',
    description: [
      'CIENTO IMMOBILIER is a real estate company based in Haiti. Its web platform presents properties for sale and rent from owners and trusted agents.',
      'Jhonsley leads web development for the platform as Head of Web Development (internship, remote).',
    ],
    categories: ['Web Development'],
    status: 'In Progress',
    stack: ['React.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'Supabase'],
    features: [
      'Property search by city, property type and budget',
      'Buy, rent and short-term rental listings',
      'Supabase authentication, database and storage',
      'Responsive interface built with Tailwind CSS',
    ],
    image: cientoImg,
    imageAlt: 'Home page of the CIENTO IMMOBILIER real estate platform',
    liveUrl: 'https://cientoimmobilier.com/',
    sourceUrl: 'https://github.com/hack509/Ciento-Immobilier',
    featured: true,
    role: 'Head of Web Development — Internship',
  },
  {
    id: 'nk-deliveri',
    name: 'NK Deliveri',
    tagline: 'Delivery Platform · PWA',
    summary:
      'A digital delivery platform designed to simplify food ordering and local delivery services in Haiti.',
    description: [
      'NK Deliveri is a Progressive Web Application that aims to make food ordering and local delivery simpler in Haiti.',
      'Jhonsley contributes as Project Lead Developer under a fixed-term contract.',
    ],
    categories: ['Web Development', 'Software Engineering'],
    status: 'In Progress',
    stack: ['React.js', 'Supabase', 'PWA'],
    features: [
      'Restaurant and dish search',
      'Home delivery in Gonaïves',
      'Multiple payment options, including mobile money and cash',
      'Installable Progressive Web App',
    ],
    image: nkDeliveriImg,
    imageAlt: 'Home page of the NK Deliveri food delivery platform',
    liveUrl: 'https://nkdeliveri.com/',
    featured: true,
    role: 'Project Lead Developer — Fixed-term Contract',
  },
  {
    id: 'edumanager',
    name: 'EduManager Pro',
    tagline: 'Educational ERP',
    summary:
      'An educational management platform that digitalizes administrative and academic operations through an integrated ERP solution.',
    description: [
      'EduManager Pro centralizes the administrative and academic operations of schools in a single web platform.',
      'Jhonsley leads the project independently, from software design to database management.',
    ],
    categories: ['Software Engineering', 'Web Development'],
    status: 'In Progress',
    stack: ['ERP Systems', 'Database Management', 'HTML', 'CSS', 'JavaScript'],
    features: [
      'Student and teacher management',
      'Grades and attendance tracking',
      'Administrative and financial operations',
    ],
    image: edumanagerImg,
    imageAlt: 'Landing page of the EduManager ERP platform',
    liveUrl: 'https://hack509.github.io/WebMarket_EduManager/',
    sourceUrl: 'https://github.com/hack509/WebMarket_EduManager',
    featured: true,
    role: 'Project Lead Developer — Independent',
  },
  {
    id: 'webaudit',
    name: 'WebAudit',
    tagline: 'Web Application Auditing Tool',
    summary:
      'A modular Python command-line tool that automatically audits web applications: security, performance, accessibility and end-to-end behaviour.',
    description: [
      'WebAudit combines discovery, security, performance, UX and end-to-end checks in a single command-line tool.',
      'Security checks cover common OWASP Top 10 risks such as XSS, SQL injection, CSRF and exposed secrets. Reports can be exported to several formats.',
    ],
    categories: ['Cybersecurity', 'Software Engineering'],
    status: 'In Progress',
    stack: ['Python', 'Playwright', 'Docker'],
    features: [
      'OWASP Top 10 checks (XSS, SQL injection, CSRF, exposed secrets)',
      'API, backend headers, CORS and rate-limiting tests',
      'Performance metrics (TTFB, LCP, CLS) and accessibility checks',
      'HTML, PDF, JSON, CSV and Markdown reports',
    ],
    sourceUrl: 'https://github.com/hack509/WebAudit',
    featured: false,
  },
];

export const projectFilters: ('All' | ProjectCategory)[] = [
  'All',
  'Web Development',
  'Artificial Intelligence',
  'Cybersecurity',
  'Software Engineering',
];
