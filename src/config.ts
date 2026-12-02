/**
 * Site-wide settings and personal links.
 * Everything personal lives here so it can be updated in one place.
 */
export const SITE = {
  name: 'Meghana',
  role: 'Data Engineer',
  company: 'Inclined Plane',
  location: 'Bengaluru, India',
  title: 'Meghana Badiger · Data Engineer',
  description:
    'Meghana Badiger, data engineer in Bengaluru. Lakehouse pipelines on Azure and AWS: messy data, handled with grace, delivered with precision.',
  url: 'https://meghana-badiger.github.io',
} as const;

export const LINKS = {
  email: 'meghanabadiger26@gmail.com',
  linkedin: 'https://www.linkedin.com/in/meghana-badiger',
  leetcode: 'https://leetcode.com/u/Meghana_Badiger/',
  github: 'https://github.com/Meghana-Badiger',
  resume: '/resume.pdf',
} as const;

/** Main navigation — ids must match the section ids on the home page. */
export const NAV = [
  { id: 'pipeline', label: 'Pipeline' },
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const;

/**
 * Visitor counts (free, no sign-up, counts only — no cookies, no personal data).
 * Service: Abacus (https://abacus.jasoncameron.dev). Change `ns` to start fresh.
 */
export const COUNTER = {
  base: 'https://abacus.jasoncameron.dev',
  ns: 'meghana-badiger-portfolio',
} as const;
