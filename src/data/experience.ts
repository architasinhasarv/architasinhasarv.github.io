import type { ExperienceItem } from '@/types/portfolio';

export const experienceData: ExperienceItem[] = [
  {
    id: 'nextzenminds',
    company: 'NEXTZENMINDS PVT LTD',
    position: 'Backend Developer – Golang',
    location: 'Kolkata, India',
    duration: 'October 2024 – Present',
    isCurrent: true,
    responsibilities: [
      'Backend application development.',
      'Golang-based REST API development.',
      'Database operations.',
      'Microservices.',
      'Scheduled background jobs.',
      'Service integrations.',
      'Backend optimization.',
      'Application reliability.',
    ],
    projects: [
      { name: 'BrainStake Accounting Management', slug: 'brainstake-accounting' },
      { name: 'eSchools Management', slug: 'eschools-management' },
      { name: 'AMAI Online Learning Platform', slug: 'amai-learning-platform' },
    ],
  },
  {
    id: 'cbnits',
    company: 'CBNITS',
    position: 'Backend Developer',
    location: 'Kolkata, India',
    duration: 'December 2021 – October 2024',
    isCurrent: false,
    responsibilities: [
      'Backend API and microservice development across enterprise client domains.',
      'GraphQL and REST API engineering in Golang and Node.js.',
      'Database modeling and operations across PostgreSQL and MongoDB.',
      'AI-powered healthcare workflow integration using Python, Ollama, and vector databases.',
    ],
    projects: [
      { name: 'Orblinq', slug: 'orblinq' },
      { name: 'eZPharmacy', slug: 'ezpharmacy' },
      { name: 'eZRX', slug: 'ezrx' },
      { name: 'SwiftSecurity', slug: 'swiftsecurity' },
      { name: 'Crew Stay', slug: 'crew-stay' },
      { name: 'MedNova.AI', slug: 'mednova-ai' },
    ],
  },
];
