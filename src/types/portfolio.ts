export interface ConfigurableLink {
  label: string;
  url: string;
  username?: string;
  isConfigured: boolean;
  placeholderText: string;
}

export interface ProfileConfig {
  name: string;
  initials: string;
  title: string;
  headline: string;
  subheading: string;
  email: string;
  phone: {
    value: string;
    isConfigured: boolean;
    placeholderText: string;
  };
  location: string;
  availability: string;
  availabilityBadge: string;
  linkedin: ConfigurableLink;
  github: ConfigurableLink;
  resumePath: string;
  summary: string[];
  aboutHighlights: {
    title: string;
    description: string;
    icon: string;
  }[];
  careerTimeline: {
    period: string;
    role: string;
    organization: string;
    location: string;
    focus: string;
  }[];
  tickerTechnologies: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  location: string;
  duration: string;
  isCurrent?: boolean;
  responsibilities: string[];
  projects: {
    name: string;
    slug: string;
  }[];
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  skills: {
    name: string;
    tag?: string;
  }[];
}

export interface ProjectDetail {
  slug: string;
  id: string;
  title: string;
  category: string;
  company: string;
  technologies: string[];
  stackNote?: string;
  shortDescription: string;
  overview: string;
  businessProblem: string;
  solution: string;
  contributions: string[];
  keyWorkflows: string[];
  workflowSteps?: string[];
  architectureDiagram: string;
  architectureNote: string;
  technicalChallenges: string[];
  lessonsLearned: string[];
  hasEditablePlaceholders?: boolean;
}

export interface ArchitectureConcept {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  explanation: string;
  keyComponents: string[];
  diagram: string;
}

export interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics?: string[];
  fork: boolean;
}
