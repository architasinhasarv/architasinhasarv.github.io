import type { ProfileConfig } from '@/types/portfolio';

const envGithubUsername = (import.meta.env.VITE_GITHUB_USERNAME as string | undefined)?.trim() || '';
const envLinkedinUrl = (import.meta.env.VITE_LINKEDIN_URL as string | undefined)?.trim() || '';
const envPhone = (import.meta.env.VITE_CONTACT_PHONE as string | undefined)?.trim() || '';

export const profileConfig: ProfileConfig = {
  name: 'Archita Sinha',
  initials: 'AS',
  title: 'Backend Developer | Golang Engineer | Microservices Specialist',
  headline: 'Building Scalable Backend Systems That Power Real-World Applications.',
  subheading:
    "I'm Archita Sinha, a Backend Developer specializing in Golang, Microservices, API Engineering and scalable application architecture.",
  email: 'architasinhasarv@gmail.com',
  phone: {
    value: envPhone,
    isConfigured: Boolean(envPhone),
    placeholderText: '[Phone Number — Configure in src/data/profile.ts or VITE_CONTACT_PHONE]',
  },
  location: 'India',
  availability: 'Open to remote opportunities and relocation.',
  availabilityBadge: 'Open to Remote & Relocation',
  linkedin: {
    label: 'LinkedIn',
    url: envLinkedinUrl,
    isConfigured: Boolean(envLinkedinUrl),
    placeholderText: '[LinkedIn URL — Configure in src/data/profile.ts or VITE_LINKEDIN_URL]',
  },
  github: {
    label: 'GitHub',
    url: envGithubUsername ? `https://github.com/${envGithubUsername}` : '',
    username: envGithubUsername,
    isConfigured: Boolean(envGithubUsername),
    placeholderText: '[GitHub Username — Configure in src/data/profile.ts or VITE_GITHUB_USERNAME]',
  },
  resumePath: '/resume/Archita_Sinha_Resume.pdf',
  summary: [
    'Backend Developer with 4+ years of professional experience designing, developing and maintaining scalable backend applications, microservices, REST APIs and GraphQL services.',
    'Strong expertise in Golang, PostgreSQL, MySQL and MongoDB, with additional experience in Node.js, Python and AI-powered applications.',
    'Experienced in developing enterprise applications across e-commerce, healthcare, cybersecurity, financial management and education technology domains.',
    'Passionate about building reliable, maintainable and high-performance backend systems, integrating complex business workflows and solving challenging engineering problems.',
  ],
  aboutHighlights: [
    {
      title: 'Backend & Microservices Engineering',
      description:
        'Designing modular, maintainable backend services in Golang and Node.js with clean separation of concerns and reliable service boundaries.',
      icon: 'Server',
    },
    {
      title: 'REST & GraphQL API Design',
      description:
        'Building type-safe GraphQL schemas with GQLGen and high-throughput REST APIs using Gin and Express.js for enterprise clients.',
      icon: 'Network',
    },
    {
      title: 'Database Architecture & Migrations',
      description:
        'Managing relational and NoSQL data models across PostgreSQL, MySQL, MongoDB, and Redis with schema migrations and query optimization.',
      icon: 'Database',
    },
    {
      title: 'Third-Party & Payment Integrations',
      description:
        'Integrating external services including payment gateways (iVeri), notification providers, and scheduled background job pipelines.',
      icon: 'Plug',
    },
    {
      title: 'AI-Powered Application Workflows',
      description:
        'Building Python-based semantic search and question-answering workflows powered by Ollama and vector databases.',
      icon: 'Cpu',
    },
    {
      title: 'Cross-Industry Enterprise Delivery',
      description:
        'Delivering production backend systems across e-commerce, healthcare, cybersecurity, fintech accounting, travel, and EdTech.',
      icon: 'Layers',
    },
  ],
  careerTimeline: [
    {
      period: 'October 2024 – Present',
      role: 'Backend Developer – Golang',
      organization: 'NEXTZENMINDS PVT LTD',
      location: 'Kolkata, India',
      focus: 'Golang microservices, REST APIs, scheduled jobs, and EdTech & Fintech platforms.',
    },
    {
      period: 'December 2021 – October 2024',
      role: 'Backend Developer',
      organization: 'CBNITS',
      location: 'Kolkata, India',
      focus: 'Enterprise backend systems across e-commerce, healthcare, cybersecurity, travel, and AI.',
    },
  ],
  tickerTechnologies: [
    'Golang',
    'PostgreSQL',
    'MySQL',
    'MongoDB',
    'GraphQL',
    'REST APIs',
    'Docker',
    'Microservices',
    'Redis',
    'Node.js',
  ],
};
