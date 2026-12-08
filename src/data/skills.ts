import type { SkillCategory } from '@/types/portfolio';

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    name: 'Programming',
    description: 'Core languages used for backend services, APIs, and automation.',
    icon: 'Code2',
    skills: [
      { name: 'Golang', tag: 'Primary' },
      { name: 'JavaScript' },
      { name: 'Python' },
      { name: 'Node.js' },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    description: 'Frameworks and API paradigms for high-reliability service interfaces.',
    icon: 'Server',
    skills: [
      { name: 'Gin' },
      { name: 'GQLGen' },
      { name: 'Express.js' },
      { name: 'REST API' },
      { name: 'GraphQL' },
    ],
  },
  {
    id: 'databases',
    name: 'Databases',
    description: 'Relational, document, and in-memory data stores for persistent & cached workloads.',
    icon: 'Database',
    skills: [
      { name: 'PostgreSQL' },
      { name: 'MySQL' },
      { name: 'MongoDB' },
      { name: 'Redis' },
    ],
  },
  {
    id: 'architecture',
    name: 'Architecture',
    description: 'System design patterns for secure, distributed, and maintainable backends.',
    icon: 'Network',
    skills: [
      { name: 'Microservices' },
      { name: 'RBAC' },
      { name: 'JWT Authentication' },
      { name: 'Distributed Systems' },
      { name: 'Database Design' },
      { name: 'Background Processing' },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    description: 'Version control, containerization, CI/CD delivery, and code quality tooling.',
    icon: 'Container',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Docker' },
      { name: 'Azure' },
      { name: 'Argo CD' },
      { name: 'SonarQube' },
    ],
  },
  {
    id: 'ai',
    name: 'AI',
    description: 'Local LLM integration, semantic retrieval, and intelligent assistant workflows.',
    icon: 'Sparkles',
    skills: [
      { name: 'Ollama' },
      { name: 'Vector Databases' },
      { name: 'Semantic Search' },
      { name: 'Prompt Engineering' },
      { name: 'Basic AI/ML' },
    ],
  },
  {
    id: 'tools',
    name: 'Tools',
    description: 'API testing, agile tracking, and team collaboration platforms.',
    icon: 'Wrench',
    skills: [
      { name: 'Postman' },
      { name: 'JIRA' },
      { name: 'Slack' },
      { name: 'Microsoft Teams' },
    ],
  },
];
