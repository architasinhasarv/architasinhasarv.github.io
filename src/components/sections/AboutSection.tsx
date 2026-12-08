import { motion } from 'framer-motion';
import { Cpu, Database, Layers, Network, Plug, Server } from 'lucide-react';
import { profileConfig } from '@/data/profile';
import { SectionHeading } from '@/components/common/SectionHeading';

const iconMap = {
  Server,
  Network,
  Database,
  Plug,
  Cpu,
  Layers,
};

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="About Me"
          title="Backend Engineering & Architecture"
          description="4+ years of experience building reliable, maintainable, and scalable backend services across enterprise domains."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Summary */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="glass-card p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
              Professional Introduction
            </h3>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {profileConfig.summary.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Career Journey Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="glass-card p-6 sm:p-8 lg:col-span-5"
          >
            <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
              Career Journey
            </h3>
            <div className="mt-6 space-y-6 border-l border-slate-200 pl-5 dark:border-slate-800">
              {profileConfig.careerTimeline.map((item) => (
                <div key={item.organization} className="relative">
                  <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-indigo-500 bg-slate-50 dark:border-indigo-400 dark:bg-obsidian" />
                  <p className="font-mono text-xs text-indigo-600 dark:text-indigo-400">
                    {item.period}
                  </p>
                  <h4 className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
                    {item.role}
                  </h4>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    {item.organization} · {item.location}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.focus}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Core Focus Highlights */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profileConfig.aboutHighlights.map((item, idx) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap] || Server;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card-hover p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
