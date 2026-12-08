import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, MapPin, Terminal } from 'lucide-react';
import { profileConfig } from '@/data/profile';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white/80 dark:border-slate-800/80 dark:bg-navy-950/90">
      <div className="section-container py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5 text-slate-900 dark:text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-500/40 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                <Terminal className="h-4 w-4" />
              </span>
              <span className="font-display text-base font-bold">{profileConfig.name}</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {profileConfig.title}
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" />
              {profileConfig.location} · {profileConfig.availability}
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              Navigation
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a href="/#about" className="hover:text-indigo-600 dark:hover:text-indigo-300">
                  About
                </a>
              </li>
              <li>
                <a href="/#experience" className="hover:text-indigo-600 dark:hover:text-indigo-300">
                  Experience
                </a>
              </li>
              <li>
                <a href="/#skills" className="hover:text-indigo-600 dark:hover:text-indigo-300">
                  Skills
                </a>
              </li>
              <li>
                <a href="/#projects" className="hover:text-indigo-600 dark:hover:text-indigo-300">
                  Projects
                </a>
              </li>
              <li>
                <a href="/#architecture" className="hover:text-indigo-600 dark:hover:text-indigo-300">
                  Architecture
                </a>
              </li>
              <li>
                <Link to="/resume" className="hover:text-indigo-600 dark:hover:text-indigo-300">
                  Resume
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              Connect
            </h3>
            <div className="mt-3 flex flex-col gap-2.5 text-sm text-slate-600 dark:text-slate-400">
              <a
                href={`mailto:${profileConfig.email}`}
                className="inline-flex items-center gap-2 hover:text-indigo-600 dark:hover:text-indigo-300"
              >
                <Mail className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
                {profileConfig.email}
              </a>

              {profileConfig.github.isConfigured ? (
                <a
                  href={profileConfig.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-indigo-600 dark:hover:text-indigo-300"
                >
                  <Github className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
                  GitHub ({profileConfig.github.username})
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 text-slate-500">
                  <Github className="h-4 w-4" />
                  {profileConfig.github.placeholderText}
                </span>
              )}

              {profileConfig.linkedin.isConfigured ? (
                <a
                  href={profileConfig.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-indigo-600 dark:hover:text-indigo-300"
                >
                  <Linkedin className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
                  LinkedIn Profile
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 text-slate-500">
                  <Linkedin className="h-4 w-4" />
                  {profileConfig.linkedin.placeholderText}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800/80 sm:flex-row">
          <p>© {currentYear} {profileConfig.name}. All rights reserved.</p>
          <p>Built with React, TypeScript, Tailwind CSS &amp; Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
