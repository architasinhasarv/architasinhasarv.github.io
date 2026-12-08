import { useState } from 'react';
import { motion } from 'framer-motion';
import { Info, Layers } from 'lucide-react';
import { architectureConcepts } from '@/data/architectures';
import { SectionHeading } from '@/components/common/SectionHeading';
import { MermaidDiagram } from '@/components/common/MermaidDiagram';
import { cn } from '@/lib/utils';

export function ArchitectureSection() {
  const [activeId, setActiveId] = useState<string>(architectureConcepts[0].id);
  const activeConcept =
    architectureConcepts.find((item) => item.id === activeId) || architectureConcepts[0];

  return (
    <section id="architecture" className="py-20 sm:py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="System Architecture"
          title="Backend Engineering Concepts"
          description="Interactive diagrams illustrating general backend engineering patterns. These represent standard architectural concepts rather than confidential diagrams from previous employers."
        />

        {/* Concept selector tabs */}
        <div
          role="tablist"
          aria-label="Backend architecture concepts"
          className="mb-8 flex flex-wrap gap-2"
        >
          {architectureConcepts.map((concept) => (
            <button
              key={concept.id}
              type="button"
              role="tab"
              aria-selected={concept.id === activeConcept.id}
              onClick={() => setActiveId(concept.id)}
              className={cn(
                'rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition-colors sm:text-sm',
                concept.id === activeConcept.id
                  ? 'border-indigo-500/60 bg-indigo-500/10 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200'
                  : 'border-slate-300 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-900 dark:border-slate-800 dark:bg-navy-900/60 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-200'
              )}
            >
              {concept.title}
            </button>
          ))}
        </div>

        {/* Active Architecture Card */}
        <motion.div
          key={activeConcept.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="glass-card p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800/80">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-indigo-600 dark:text-indigo-400">
                <Layers className="h-3.5 w-3.5" />
                {activeConcept.category} · Illustrative Concept
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                {activeConcept.title}
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {activeConcept.subtitle}
              </p>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs text-slate-700 dark:border-slate-700/80 dark:bg-navy-950/80 dark:text-slate-300">
              <Info className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" />
              General Engineering Pattern
            </span>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeConcept.explanation}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Key Building Blocks
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeConcept.keyComponents.map((comp) => (
                    <li
                      key={comp}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                      <span>{comp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <MermaidDiagram
                chart={activeConcept.diagram}
                caption={`Illustrative ${activeConcept.title} diagram — general backend engineering concept.`}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
