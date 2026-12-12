import type { NavItem, Profile } from '../types';
import photo from '../assets/images/profile.webp';

/**
 * Single source of truth for personal information.
 * Edit this file to update the portfolio — components never hard-code profile data.
 */
export const profile: Profile = {
  name: 'Jhonsley Desulma',
  shortName: 'Jhonsley',
  initials: 'JD',
  headline: 'Web Development • Python • JavaScript • React.js • Cybersecurity • Blue Team • SOC',
  roles: ['Computer Science Student', 'Software Developer', 'Web Developer'],
  tagline:
    'I build modern web applications and work toward strengthening digital security — combining software development, cybersecurity and artificial intelligence to solve real-world problems.',
  location: 'Haiti',
  email: 'desulmajohnsley@gmail.com',
  phone: '+509 4144 4671',
  siteUrl: 'https://desulma-dev.vercel.app',
  cvUrl: `${import.meta.env.BASE_URL}cv/Jhonsley-Desulma-CV.pdf`,
  cvFileName: 'Jhonsley-Desulma-CV.pdf',
  photo,
  photoAlt: 'Portrait of Jhonsley Desulma',
  coreStack: ['React.js', 'TypeScript', 'JavaScript', 'Python', 'Supabase', 'Cybersecurity'],
  about: {
    background: [
      'I am a Computer Science student passionate about building innovative digital solutions, developing modern web applications, and strengthening digital security.',
      'With a growing focus on web development, cybersecurity, and artificial intelligence, I am committed to combining technical knowledge, creativity, and problem-solving skills to address real-world challenges.',
      'I continuously develop my technical expertise through hands-on practice, independent learning, and software development projects. My goal is to design efficient, reliable, and secure digital solutions while contributing to technological innovation and digital transformation.',
    ],
    interests: [
      'Web Development and Application Design',
      'Cybersecurity and Information Systems Security',
      'Artificial Intelligence and Robotics',
      'Software Development and Problem-Solving',
      'Technology Innovation and Digital Transformation',
    ],
    objective:
      'I am eager to connect with industry professionals, collaborate on impactful technology projects, and explore opportunities that will allow me to strengthen my skills, gain practical experience, and contribute to meaningful innovations in the technology sector.',
  },
  socials: [
    { label: 'GitHub', href: 'https://github.com/hack509', display: 'github.com/hack509', icon: 'github' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/jhonsley-desulma-678359367',
      display: 'in/jhonsley-desulma',
      icon: 'linkedin',
    },
    { label: 'Email', href: 'mailto:desulmajohnsley@gmail.com', display: 'desulmajohnsley@gmail.com', icon: 'mail' },
    { label: 'Portfolio', href: 'https://desulma-dev.vercel.app', display: 'desulma-dev.vercel.app', icon: 'globe' },
  ],
};

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
