import { profileConfig } from '@/data/profile';

export function TechTicker() {
  const items = [...profileConfig.tickerTechnologies, ...profileConfig.tickerTechnologies];

  return (
    <div
      aria-label="Core backend technologies"
      className="relative mt-14 overflow-hidden border-y border-slate-200 bg-white/70 py-4 dark:border-slate-800/80 dark:bg-navy-950/60"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-slate-50 to-transparent dark:from-obsidian" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-slate-50 to-transparent dark:from-obsidian" />

      <div className="flex w-max animate-ticker items-center gap-8 whitespace-nowrap">
        {items.map((tech, index) => (
          <div key={`${tech}-${index}`} className="flex items-center gap-8">
            <span className="font-mono text-sm font-medium text-slate-700 dark:text-slate-300">
              {tech}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500/60" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}
