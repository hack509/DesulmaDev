import type { EducationEntry } from '../types';

export const education: EducationEntry[] = [
  {
    id: 'inuka',
    institution: 'Université INUKA',
    program: 'Computer Science — Degree Track',
    start: 'September 2026',
    end: 'November 2030',
    level: 'L1',
    tracks: [{ title: 'Focus areas', topics: ['Mathematics', 'Problem Solving', 'Algorithms', 'Computer Science'] }],
  },
  {
    id: 'codepath',
    institution: 'CodePath',
    program: 'Intermediate Cybersecurity & Intermediate Web Development',
    start: 'September 2026',
    end: 'November 2026',
    summary:
      'Selected for two competitive technical fellowships at CodePath, a U.S.-based nonprofit that trains the next generation of software engineers.',
    tracks: [
      {
        title: 'Intermediate Cybersecurity',
        topics: [
          'Offensive and Defensive Security Fundamentals',
          'Penetration Testing',
          'Vulnerability Assessment',
          'Network Security',
          'CTF Challenges',
        ],
      },
      {
        title: 'Intermediate Web Development',
        topics: [
          'Full-Stack Web Development',
          'React.js',
          'Frontend Development',
          'APIs',
          'Databases',
          'Deployment Best Practices',
        ],
      },
    ],
  },
];
