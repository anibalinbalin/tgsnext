import { NavItem } from '@/types';

export const mainNavigation: NavItem[] = [
  {
    label: 'Our School',
    href: '/ourschool',
    items: [
      { label: 'Welcome from the Heads', href: '/welcome' },
      { label: 'Mission, Vision & Values', href: '/missionvisionvalues' },
      { label: 'Our Philosophy', href: '/our-philosophy' },
      { label: 'Our Approach', href: '/approach' },
      { label: 'Our Team', href: '/team' },
      { label: 'Our Campus', href: '/campus' },
      { label: 'The Heron', href: '/heron' },
      { label: 'Accreditation', href: '/accreditation' },
    ],
  },
  {
    label: 'Admissions',
    href: '/admissions',
    items: [
      { label: 'Admissions Overview', href: '/admissions' },
      { label: 'Apply', href: '/apply' },
      { label: 'Visit Us', href: '/visit' },
      { label: 'Tuition & Financial Assistance', href: '/tuition' },
      { label: 'FAQs', href: '/faqs' },
    ],
  },
  {
    label: 'Academics',
    href: '/academics',
    items: [
      { label: 'Academic Overview', href: '/academics' },
      { label: 'Early Years', href: '/early-years' },
      { label: 'Primary School', href: '/primary-school' },
      { label: 'Secondary School', href: '/secondary-school' },
    ],
  },
  {
    label: 'Co-curricular',
    href: '/cocurricular',
    items: [
      { label: 'Co-curricular Overview', href: '/cocurricular' },
      { label: 'Arts', href: '/arts' },
      { label: 'Athletics', href: '/athletics' },
      { label: 'Community Service', href: '/community-service' },
    ],
  },
  {
    label: 'School Life',
    href: '/school-life',
    items: [
      { label: 'A Day in the Life', href: '/day-in-life' },
      { label: 'Student Support', href: '/student-support' },
      { label: 'Food & Nutrition', href: '/food' },
      { label: 'Transportation', href: '/transportation' },
    ],
  },
  {
    label: 'Community',
    href: '/community',
  },
];

export const socialLinks = [
  {
    platform: 'instagram' as const,
    url: 'https://instagram.com/thegarzonschool',
    icon: 'instagram-unauth-icon',
  },
  {
    platform: 'linkedin' as const,
    url: 'https://www.linkedin.com/company/the-garz-n-school',
    icon: 'linkedin-unauth-icon',
  },
];
