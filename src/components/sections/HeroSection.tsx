import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profileConfig } from '@/data/profile';
import { BackendArchitectureIllustration } from '@/components/home/BackendArchitectureIllustration';
import { TechTicker } from '@/components/home/TechTicker';

export function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative overflow-hidden pt-12 pb-8 sm:pt-20 sm:pb-12">
      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            {/* Availability indicator */}
            <div className="inline-flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500 dark:bg-emerald-400" />
                {profileConfig.availabilityBadge}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" />
                {profileConfig.location}
              </span>
            </div>

            <h1 className="mt-6 text-3xl font-bold leading-[1.15] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.25rem]">
              Building Scalable{' '}
              <span className="gradient-text">Backend Systems</span> That Power
              Real-World Applications.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {profileConfig.subheading}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="btn-primary"
              >
                View My Projects
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={profileConfig.resumePath}
                download="Archita_Sinha_Resume.pdf"
                className="btn-secondary"
              >
                <Download className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                Download Resume
              </a>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="btn-secondary"
              >
                <Mail className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                Contact Me
              </button>
            </div>

            {/* Social / Profile Links */}
            <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-6 dark:border-slate-800/80">
              {profileConfig.github.isConfigured ? (
                <a
                  href={profileConfig.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-slate-700 transition-colors hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                >
                  <Github className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  GitHub
                </a>
              ) : (
                <a
                  href="#github"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('github');
                  }}
                  className="inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                  title={profileConfig.github.placeholderText}
                >
                  <Github className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                  GitHub (Configurable)
                </a>
              )}

              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">•</span>

              {profileConfig.linkedin.isConfigured ? (
                <a
                  href={profileConfig.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-slate-700 transition-colors hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                >
                  <Linkedin className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  LinkedIn
                </a>
              ) : (
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('contact');
                  }}
                  className="inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                  title={profileConfig.linkedin.placeholderText}
                >
                  <Linkedin className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                  LinkedIn (Configurable)
                </a>
              )}
            </div>
          </motion.div>

          {/* Right column: Architecture Visualization */}
          <div className="lg:col-span-5">
            <BackendArchitectureIllustration />
          </div>
        </div>
      </div>

      <TechTicker />
    </section>
  );
}
