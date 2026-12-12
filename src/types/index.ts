export type SectionId =
  | 'home'
  | 'about'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'certifications'
  | 'education'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface SocialLink {
  label: string;
  href: string;
  /** Short handle shown next to the label, e.g. "github.com/hack509". */
  display: string;
  icon: 'github' | 'linkedin' | 'mail' | 'phone' | 'globe';
}

export interface Profile {
  name: string;
  shortName: string;
  initials: string;
  headline: string;
  roles: string[];
  tagline: string;
  location: string;
  email: string;
  phone?: string;
  siteUrl: string;
  cvUrl: string;
  cvFileName: string;
  photo: string;
  photoAlt: string;
  coreStack: string[];
  about: {
    background: string[];
    interests: string[];
    objective: string;
  };
  socials: SocialLink[];
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  /** Optional umbrella, e.g. "ByteForce" for JuriPredictAI. */
  context?: string;
  type: 'Independent' | 'Internship' | 'Fixed-term Contract' | 'Full-time' | 'Part-time';
  start: string;
  end: string;
  location?: string;
  description: string;
  skills: string[];
  url?: string;
  logo?: string;
  projectId?: string;
}

export type ProjectCategory =
  | 'Web Development'
  | 'Artificial Intelligence'
  | 'Cybersecurity'
  | 'Software Engineering';

export type ProjectStatus = 'Completed' | 'In Progress' | 'Research';

export interface Project {
  id: string;
  name: string;
  tagline: string;
  summary: string;
  description: string[];
  categories: ProjectCategory[];
  status: ProjectStatus;
  stack: string[];
  features: string[];
  image?: string;
  imageAlt?: string;
  liveUrl?: string;
  sourceUrl?: string;
  featured: boolean;
  /** Short note about the project's origin or role (shown in the detail view). */
  role?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  icon: 'layout' | 'server' | 'database' | 'shield' | 'brain' | 'wrench';
  items: string[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  program: string;
  start: string;
  end: string;
  level?: string;
  summary?: string;
  tracks: { title: string; topics: string[] }[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  expires?: string;
  credentialId: string;
  /** Only set when the verification URL is known to be genuine. */
  verifyUrl?: string;
  proofImage?: string;
  /** Brand-neutral monogram colour for the issuer badge. */
  accent: string;
  monogram: string;
  domain: 'Cybersecurity' | 'Web Development' | 'Problem Solving' | 'Artificial Intelligence';
}
