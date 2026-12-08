import { Link } from 'react-router-dom';
import { Download, Eye, FileText } from 'lucide-react';
import { profileConfig } from '@/data/profile';
import { SectionHeading } from '@/components/common/SectionHeading';

export function ResumeSection() {
  return (
    <section id="resume" className="py-20 sm:py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Curriculum Vitae"
          title="ATS-Friendly Resume"
          description="Download a two-page, ATS-compatible PDF resume or preview the structured web version with confirmed experience, skills, and project highlights."
        />

        <div className="glass-card flex flex-col justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-indigo-500/40 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                {profileConfig.name} — Resume (PDF)
              </h3>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Includes confirmed roles at NEXTZENMINDS PVT LTD and CBNITS, categorized
                backend skills, and project summaries. Missing contact placeholders (phone,
                LinkedIn, GitHub) are clearly marked for easy customization.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link to="/resume" className="btn-secondary">
              <Eye className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              Preview Resume
            </Link>
            <a
              href={profileConfig.resumePath}
              download="Archita_Sinha_Resume.pdf"
              className="btn-primary"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
