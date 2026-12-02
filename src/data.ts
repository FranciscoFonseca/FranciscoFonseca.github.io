export const profile = {
  name: 'Francisco Fonseca',
  role: 'Senior Full Stack Developer',
  tagline: 'React Native · TypeScript · Node.js',
  location: 'San Pedro Sula, Honduras · Remote (UTC-6)',
  intro:
    'I build mobile and web products end to end: React Native apps with native iOS modules, React and Next.js frontends, and Node.js/NestJS backends. 7+ years shipping software for logistics, supply chain, retail and e-commerce teams.',
  email: 'francisco.fonseca997@gmail.com',
  linkedin: 'https://www.linkedin.com/in/franciscofonseca-dev/',
  github: 'https://github.com/FranciscoFonseca',
  languages: 'Spanish (native) · English (professional)',
};

export type Project = {
  name: string;
  summary: string;
  details: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  imageKind: 'wide' | 'phone';
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: 'Limón',
    summary:
      'Live grocery-price comparator and basket optimizer for San Pedro Sula, Honduras, on web and mobile.',
    details: [
      'Scrapes four supermarket chains in real time through per-store adapters, with a 15-minute cache and per-store health reporting.',
      'Streams results to the client with Server-Sent Events, so each store appears as soon as it answers.',
      'Normalizes products across stores (brands, sizes, packs, EAN barcodes) and finds the cheapest single store or split route for a whole basket.',
      'Hardened for production: strict CSP, rate limiting, Playwright browser tests against simulated stores, deployed on Vercel.',
      'Expo mobile app on the same API.',
    ],
    stack: ['NestJS', 'TypeScript', 'SSE', 'Tailwind', 'Playwright', 'React Native / Expo', 'Vercel'],
    image: '/img/limon.png',
    imageAlt: 'Limón: compare supermarket prices live in San Pedro Sula',
    imageKind: 'wide',
    links: [{ label: 'Live demo', href: 'https://limon-hazel.vercel.app' }],
  },
  {
    name: 'CreditPulse',
    summary:
      'React Native credit tracker with a native iOS home-screen widget kept in sync through a Swift bridge.',
    details: [
      'Custom Swift native module exposes promise-based methods to JavaScript.',
      'App and WidgetKit extension share data through an App Group; every store change reloads the widget timeline.',
      'Zustand state persisted with AsyncStorage, and local notifications for payment reminders and high utilization.',
    ],
    stack: ['React Native', 'TypeScript', 'Swift', 'SwiftUI', 'WidgetKit', 'Zustand', 'Notifee'],
    image: '/img/creditpulse-dashboard.jpg',
    imageAlt: 'CreditPulse dashboard on iPhone',
    imageKind: 'phone',
    links: [{ label: 'Source on GitHub', href: 'https://github.com/FranciscoFonseca/CreditPulse' }],
  },
];

export type Job = {
  title: string;
  company: string;
  period: string;
  points: string[];
};

export const experience: Job[] = [
  {
    title: 'Senior Full Stack Software Developer',
    company: 'Puzzle',
    period: 'Jan 2024 – Present',
    points: [
      'Build product features in React Native (Expo) and TypeScript.',
      'Write custom native iOS modules and bridges.',
      'Own iOS and Android CI/CD with GitHub Actions, plus App Store and Google Play releases.',
      'Work with backend teams on architecture and data integration.',
    ],
  },
  {
    title: 'Software Analyst',
    company: 'Grupo Cadelga',
    period: 'Jul 2023 – Jan 2024',
    points: [
      'Led development and deployment of new React Native applications integrated with backend services.',
      'Refactored legacy code and ran CI/CD across environments.',
    ],
  },
  {
    title: 'Software Developer',
    company: 'CODE Éxitos',
    period: 'Aug 2021 – Jul 2023',
    points: [
      'Built a new platform from scratch with React, React Native and NestJS on DynamoDB and OpenSearch.',
      'Migrated PHP/Laravel applications to MERN and to React + NestJS.',
    ],
  },
  {
    title: 'Software Application Developer',
    company: 'Seaboard Solutions',
    period: 'Aug 2019 – Sep 2020',
    points: [
      'Developed web applications, APIs and databases; tuned performance with stored procedures and views.',
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Mobile', items: ['React Native', 'Expo', 'iOS native modules', 'Swift', 'App Store / Play releases'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind'] },
  { group: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'REST', 'SSE', 'PHP / Laravel', 'C#'] },
  { group: 'Data', items: ['MongoDB', 'DynamoDB', 'OpenSearch', 'SQL'] },
  { group: 'Delivery', items: ['GitHub Actions', 'Vercel', 'Playwright', 'Git'] },
];
