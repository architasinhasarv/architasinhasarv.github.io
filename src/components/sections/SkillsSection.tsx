import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Container, Database, Network, Server, Sparkles, Wrench } from 'lucide-react';
import { skillCategories } from '@/data/skills';
import { SectionHeading } from '@/components/common/SectionHeading';
import { cn } from '@/lib/utils';

const iconMap = {
  Code2,
  Server,
  Database,
  Network,
  Container,
  Sparkles,
  Wrench,
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Backend Engineering Stack"
          description="Languages, frameworks, databases, architectural patterns, DevOps tooling, and AI technologies used in production."
        />

        {/* Interactive category filter */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={cn(
              'rounded-xl border px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm',
              selectedCategory === 'all'
                ? 'border-indigo-500/60 bg-indigo-500/10 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200'
                : 'border-slate-300 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-900 dark:border-slate-800 dark:bg-navy-900/60 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-200'
            )}
          >
            All Categories
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                'rounded-xl border px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm',
                selectedCategory === cat.id
                  ? 'border-indigo-500/60 bg-indigo-500/10 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200'
                  : 'border-slate-300 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-900 dark:border-slate-800 dark:bg-navy-900/60 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-200'
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Categorized cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((cat, idx) => {
            const Icon = iconMap[cat.icon as keyof typeof iconMap] || Server;
            return (
              <motion.div
                key={cat.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="glass-card-hover flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                        {cat.name}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs font-medium',
                        skill.tag
                          ? 'border-indigo-500/40 bg-indigo-500/10 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200'
                          : 'border-slate-300 bg-slate-50 text-slate-700 dark:border-slate-700/80 dark:bg-navy-950/80 dark:text-slate-200'
                      )}
                    >
                      {skill.name}
                      {skill.tag && (
                        <span className="rounded bg-indigo-500/15 px-1 py-0.5 text-[10px] text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                          {skill.tag}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
