import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Cpu,
  Layers,
  Lightbulb,
  Wrench,
} from 'lucide-react';
import { getProjectBySlug, projectsData } from '@/data/projects';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { TechBadge } from '@/components/common/TechBadge';
import { MermaidDiagram } from '@/components/common/MermaidDiagram';
import { ConfigurableNotice } from '@/components/common/ConfigurableNotice';
import { WorkflowVisualizer } from '@/components/projects/WorkflowVisualizer';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  useDocumentTitle(
    project
      ? `${project.title} | Archita Sinha`
      : 'Project Not Found | Archita Sinha',
    project?.shortDescription
  );

  if (!project) {
    return (
      <section className="section-container py-24 text-center">
        <div className="glass-card mx-auto max-w-lg p-8">
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Project Not Found
          </h1>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
            The requested project case study does not exist or has been moved.
          </p>
          <Link to="/#projects" className="btn-primary mt-6">
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>
        </div>
      </section>
    );
  }

  const currentIndex = projectsData.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? projectsData[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projectsData.length - 1 ? projectsData[currentIndex + 1] : null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="section-container py-12 sm:py-16"
    >
      <Link
        to="/#projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to All Projects
      </Link>

      {/* Header */}
      <header className="glass-card mt-6 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Project {project.id} · {project.category}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-100 px-3 py-1 text-xs text-slate-700 dark:border-slate-700/80 dark:bg-navy-950/80 dark:text-slate-300">
            <Building2 className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" />
            {project.company}
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
          {project.shortDescription}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <TechBadge
              key={tech}
              label={tech}
              variant={
                tech.toLowerCase().includes('confirm') ||
                tech.toLowerCase().includes('pending')
                  ? 'warning'
                  : 'accent'
              }
            />
          ))}
        </div>

        {project.stackNote && (
          <div className="mt-5">
            <ConfigurableNotice
              title="Stack Configuration Note"
              description={project.stackNote}
            />
          </div>
        )}
      </header>

      {/* Overview, Problem, Solution */}
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <section className="glass-card p-6">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Project Overview
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {project.overview}
          </p>
        </section>

        <section className="glass-card p-6">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Business Problem
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {project.businessProblem}
          </p>
        </section>

        <section className="glass-card p-6">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Solution
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {project.solution}
          </p>
        </section>
      </div>

      {/* Contributions & Workflows */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="glass-card p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <Wrench className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              My Contributions
            </h2>
          </div>
          <ul className="mt-4 space-y-2.5">
            {project.contributions.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="glass-card p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <Cpu className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Key Backend Workflows
            </h2>
          </div>
          <ul className="mt-4 space-y-2.5">
            {project.keyWorkflows.map((flow) => (
              <li key={flow} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-500 dark:bg-purple-400" />
                <span>{flow}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Optional Explicit Step-by-Step Workflow Visualizer (e.g. AMAI) */}
      {project.workflowSteps && project.workflowSteps.length > 0 && (
        <section className="glass-card mt-8 p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Confirmed Enrollment &amp; Payment Flow
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Step-by-step student journey from registration through iVeri payment verification to live class access.
          </p>
          <div className="mt-5">
            <WorkflowVisualizer
              steps={project.workflowSteps}
              title="Student Enrollment & iVeri Payment Workflow"
            />
          </div>
        </section>
      )}

      {/* Architecture Visualization */}
      <section className="glass-card mt-8 p-6 sm:p-8">
        <div className="flex items-center gap-2.5">
          <Layers className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Architecture Visualization
          </h2>
        </div>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {project.architectureNote}
        </p>
        <div className="mt-5">
          <MermaidDiagram chart={project.architectureDiagram} />
        </div>
      </section>

      {/* Technical Challenges & Lessons Learned */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="glass-card p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Important Technical Challenges
          </h2>
          <ul className="mt-4 space-y-3">
            {project.technicalChallenges.map((challenge) => (
              <li
                key={challenge}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                <span>{challenge}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="glass-card p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <Lightbulb className="h-5 w-5 text-amber-500 dark:text-amber-400" />
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Lessons Learned
            </h2>
          </div>
          <ul className="mt-4 space-y-3">
            {project.lessonsLearned.map((lesson) => (
              <li
                key={lesson}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500 dark:bg-amber-400" />
                <span>{lesson}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {project.hasEditablePlaceholders && (
        <div className="mt-8">
          <ConfigurableNotice
            title="Editable Case Study Content"
            description="Proprietary source code and confidential employer architecture are intentionally omitted. Items marked [Editable Placeholder] can be customized directly in src/data/projects.ts."
          />
        </div>
      )}

      {/* Prev / Next Navigation */}
      <nav
        aria-label="Project navigation"
        className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800/80"
      >
        {prevProject ? (
          <Link to={`/projects/${prevProject.slug}`} className="btn-secondary">
            <ArrowLeft className="h-4 w-4" />
            {prevProject.title}
          </Link>
        ) : (
          <span />
        )}
        {nextProject && (
          <Link to={`/projects/${nextProject.slug}`} className="btn-secondary">
            {nextProject.title}
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </nav>
    </motion.article>
  );
}
