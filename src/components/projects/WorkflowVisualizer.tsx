import { ArrowDown } from 'lucide-react';

interface WorkflowVisualizerProps {
  steps: string[];
  title?: string;
}

export function WorkflowVisualizer({
  steps,
  title = 'End-to-End Workflow',
}: WorkflowVisualizerProps) {
  return (
    <div className="rounded-xl border border-indigo-500/30 bg-slate-50/90 p-5 dark:bg-navy-950/90 sm:p-6">
      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
        {title}
      </p>
      <div className="mt-4 flex flex-col items-center">
        {steps.map((step, index) => (
          <div key={step} className="flex w-full max-w-md flex-col items-center">
            <div className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 shadow-sm dark:border-slate-700/80 dark:bg-navy-900/90 dark:text-white">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-indigo-500/15 font-mono text-xs font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                {index + 1}
              </span>
              <span>{step}</span>
            </div>
            {index < steps.length - 1 && (
              <ArrowDown className="my-2 h-4 w-4 text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
