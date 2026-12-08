import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { ArchitectureSection } from '@/components/sections/ArchitectureSection';
import { GitHubSection } from '@/components/sections/GitHubSection';
import { ResumeSection } from '@/components/sections/ResumeSection';
import { ContactSection } from '@/components/sections/ContactSection';

export function HomePage() {
  const location = useLocation();

  useDocumentTitle(
    'Archita Sinha | Backend Developer & Golang Engineer',
    'Portfolio of Archita Sinha — Backend Developer with 4+ years of experience specializing in Golang, Microservices, REST APIs, GraphQL, PostgreSQL, MySQL, MongoDB, and scalable backend architecture.'
  );

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    }
  }, [location.hash]);

  return (
    <>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <ArchitectureSection />
      <GitHubSection />
      <ResumeSection />
      <ContactSection />
    </>
  );
}
