import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import { profileConfig } from '@/data/profile';
import { experienceData } from '@/data/experience';
import { skillCategories } from '@/data/skills';
import { projectsData } from '@/data/projects';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { ConfigurableNotice } from '@/components/common/ConfigurableNotice';

export function ResumePage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useDocumentTitle(
    'Resume | Archita Sinha — Backend Developer',
    'ATS-friendly two-page resume of Archita Sinha, Backend Developer specializing in Golang, Microservices, REST APIs, and GraphQL.'
  );

  return (
    <section className="section-container py-12 sm:py-16">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-secondary"
          >
            <Printer className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            Print Page
          </button>
          <a
            href={profileConfig.resumePath}
            download="Archita_Sinha_Resume.pdf"
            className="btn-primary"
          >
            <Download className="h-4 w-4" />
            Download PDF Resume
          </a>
        </div>
      </div>

      <div className="mb-6 print:hidden">
        <ConfigurableNotice
          title="Configurable Contact Placeholders"
          description="Phone, LinkedIn, and GitHub placeholders are clearly marked below until your final details are configured in src/data/profile.ts or .env.local."
        />
      </div>

      {/* ATS-Friendly Clean Resume Sheet */}
      <div className="rounded-2xl border border-slate-700/80 bg-white p-8 text-slate-900 shadow-2xl sm:p-12 print:border-none print:p-0 print:shadow-none">
        {/* Header */}
        <header className="border-b border-slate-300 pb-5">
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">
            {profileConfig.name}
          </h1>
          <p className="mt-1 text-base font-semibold text-indigo-700">
            {profileConfig.title}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-700">
            <span>Email: {profileConfig.email}</span>
            <span>
              Phone:{' '}
              {profileConfig.phone.isConfigured
                ? profileConfig.phone.value
                : '[Phone Number — Update Before Sending]'}
            </span>
            <span>Location: {profileConfig.location}</span>
            <span>Availability: {profileConfig.availability}</span>
            <span>
              LinkedIn:{' '}
              {profileConfig.linkedin.isConfigured
                ? profileConfig.linkedin.url
                : '[LinkedIn URL Placeholder]'}
            </span>
            <span>
              GitHub:{' '}
              {profileConfig.github.isConfigured
                ? profileConfig.github.url
                : '[GitHub URL Placeholder]'}
            </span>
          </div>
        </header>

        {/* Professional Summary */}
        <section className="mt-6">
          <h2 className="border-b border-slate-200 pb-1 font-display text-sm font-bold uppercase tracking-wider text-slate-800">
            Professional Summary
          </h2>
          <div className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
            {profileConfig.summary.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="mt-6">
          <h2 className="border-b border-slate-200 pb-1 font-display text-sm font-bold uppercase tracking-wider text-slate-800">
            Technical Skills
          </h2>
          <div className="mt-2.5 space-y-1.5 text-xs text-slate-700 sm:text-sm">
            {skillCategories.map((cat) => (
              <p key={cat.id}>
                <strong className="text-slate-900">{cat.name}:</strong>{' '}
                {cat.skills.map((s) => s.name).join(', ')}
              </p>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="mt-6">
          <h2 className="border-b border-slate-200 pb-1 font-display text-sm font-bold uppercase tracking-wider text-slate-800">
            Professional Experience
          </h2>
          <div className="mt-3 space-y-5">
            {experienceData.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-slate-900">
                    {exp.company} — {exp.position}
                  </h3>
                  <span className="text-xs font-medium text-slate-600">
                    {exp.duration} | {exp.location}
                  </span>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-700 sm:text-sm">
                  {exp.responsibilities.map((resp) => (
                    <li key={resp}>{resp}</li>
                  ))}
                </ul>
                <p className="mt-2 text-xs text-slate-700">
                  <strong>Projects:</strong>{' '}
                  {exp.projects.map((p) => p.name).join(', ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Key Projects */}
        <section className="mt-6">
          <h2 className="border-b border-slate-200 pb-1 font-display text-sm font-bold uppercase tracking-wider text-slate-800">
            Selected Projects
          </h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {projectsData.map((proj) => (
              <div key={proj.slug} className="rounded-lg border border-slate-200 p-3">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    {proj.title}
                  </h3>
                  <span className="text-[11px] font-medium text-slate-500">
                    {proj.category}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  <strong>Stack:</strong> {proj.technologies.join(', ')}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  {proj.shortDescription}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
