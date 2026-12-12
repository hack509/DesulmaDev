import type { Certification } from '../types';

/**
 * verifyUrl is only filled in when the issuer's public verification format is known
 * and matches the credential ID. Add other links once you have the official URL.
 */
export const certifications: Certification[] = [
  {
    id: 'codepath-cyber',
    title: 'Intermediate Cybersecurity Certificate',
    issuer: 'CodePath',
    issued: 'November 2026',
    credentialId: '05c83934-cd0f-4e0c-b546-79a13ee1e8c2',
    accent: '#06B6D4',
    monogram: 'CP',
    domain: 'Cybersecurity',
  },
  {
    id: 'codepath-web',
    title: 'Intermediate Web Development Certificate',
    issuer: 'CodePath',
    issued: 'November 2026',
    credentialId: '12f95bbd-399a-4d67-9605-a28ab09a14d8',
    accent: '#3B82F6',
    monogram: 'CP',
    domain: 'Web Development',
  },
  {
    id: 'upenn-ct',
    title: 'Computational Thinking for Problem Solving',
    issuer: 'University of Pennsylvania',
    issued: 'November 2026',
    credentialId: 'TCI7JN1BKFUM',
    verifyUrl: 'https://coursera.org/verify/TCI7JN1BKFUM',
    accent: '#8B5CF6',
    monogram: 'UP',
    domain: 'Problem Solving',
  },
  {
    id: 'anthropic-claude-101',
    title: 'Claude Academy: Claude 101',
    issuer: 'Anthropic',
    issued: 'September 2026',
    credentialId: '23301fc22004874837af13c2d22dfee5',
    accent: '#D97757',
    monogram: 'A',
    domain: 'Artificial Intelligence',
  },
  {
    id: 'fcc-rwd',
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    issued: 'April 2026',
    credentialId: 'fcc0d7ba0fd-8993-4c34-b98b-8fbf90fdc908-rwdv9',
    accent: '#22C55E',
    monogram: 'fCC',
    domain: 'Web Development',
  },
  {
    id: 'thm-cyber-101',
    title: 'Cyber Security 101',
    issuer: 'TryHackMe',
    issued: 'January 2026',
    expires: 'January 2029',
    credentialId: 'THM-EQGTTRBXLI',
    verifyUrl: 'https://tryhackme.com/certificate/THM-EQGTTRBXLI',
    accent: '#EF4444',
    monogram: 'THM',
    domain: 'Cybersecurity',
  },
];
