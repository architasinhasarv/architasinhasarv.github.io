import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Briefcase, Calendar, MapPin } from 'lucide-react';
import { experienceData } from '@/data/experience';
import { SectionHeading } from '@/components/common/SectionHeading';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 sm:py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Experience"
          title="Professional Timeline"
          description="Roles, core backend responsibilities, and enterprise projects delivered across fintech, EdTech, e-commerce, healthcare, and cybersecurity."
        />

        <div className="relative space-y-8 before:absolute before:left-4 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-gradient-to-b before:from-indigo-500/60 before:via-purple-500/40 before:to-transparent md:before:left-6">
          {experienceData.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative pl-11 md:pl-16"
            >
              {/* Timeline marker */}
              <div className="absolute left-1.5 top-6 flex h-5 w-5 items-center justify-center rounded-full border border-indigo-500 bg-slate-50 dark:border-indigo-400 dark:bg-obsidian md:left-3.5">
                <span
                  className={`h-2 w-2 rounded-full ${
                    exp.isCurrent ? 'bg-emerald-500 dark:bg-emerald-400' : 'bg-indigo-500 dark:bg-indigo-400'
                  }`}
                />
              </div>

              <div className="glass-card p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800/80">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                        {exp.company}
                      </h3>
                      {exp.isCurrent && (
                        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-1 inline-flex items-center gap-2 text-base font-medium text-indigo-600 dark:text-indigo-300">
                      <Briefcase className="h-4 w-4" />
                      {exp.position}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-1 text-xs text-slate-500 dark:text-slate-400 sm:items-end">
                    <span className="inline-flex items-center gap-1.5 font-mono text-slate-700 dark:text-slate-200">
                      <Calendar className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-purple-500 dark:text-purple-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <div className="mt-6 grid gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Responsibilities
                    </h4>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-5">
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Projects
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {exp.projects.map((proj) => (
                        <Link
                          key={proj.slug}
                          to={`/projects/${proj.slug}`}
                          className="group inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700/80 dark:bg-navy-950/70 dark:text-slate-200 dark:hover:border-indigo-500/50 dark:hover:bg-indigo-500/10 dark:hover:text-white"
                        >
                          {proj.name}
                          <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-300" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
