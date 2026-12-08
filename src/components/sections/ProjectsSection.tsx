import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Building2 } from 'lucide-react';
import { projectsData } from '@/data/projects';
import { SectionHeading } from '@/components/common/SectionHeading';
import { TechBadge } from '@/components/common/TechBadge';
import { cn } from '@/lib/utils';

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(projectsData.map((p) => p.category)))];

  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Project Showcase"
          title="Enterprise & Backend Systems"
          description="Explore 9 production projects across fintech, EdTech, healthcare, e-commerce, cybersecurity, travel, and AI. Select any project for its full breakdown and architecture."
        />

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={cn(
                'rounded-xl border px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm',
                selectedCategory === category
                  ? 'border-indigo-500/60 bg-indigo-500/10 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200'
                  : 'border-slate-300 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-900 dark:border-slate-800 dark:bg-navy-900/60 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-200'
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="glass-card-hover flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    {project.id} · {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                    <Building2 className="h-3 w-3 text-slate-400 dark:text-slate-500" />
                    {project.company}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.shortDescription}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <TechBadge
                      key={tech}
                      label={tech}
                      variant={
                        tech.toLowerCase().includes('confirm') ||
                        tech.toLowerCase().includes('pending')
                          ? 'warning'
                          : 'default'
                      }
                    />
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800/80">
                <Link
                  to={`/projects/${project.slug}`}
                  className="group inline-flex items-center gap-2 text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-700 dark:text-indigo-300 dark:hover:text-indigo-200"
                >
                  View Case Study &amp; Architecture
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
