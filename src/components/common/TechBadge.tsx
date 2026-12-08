import { cn } from '@/lib/utils';

interface TechBadgeProps {
  label: string;
  variant?: 'default' | 'accent' | 'warning';
  className?: string;
}

export function TechBadge({ label, variant = 'default', className }: TechBadgeProps) {
  const styles = {
    default:
      'border-slate-300/90 bg-slate-100 text-slate-700 dark:border-slate-700/80 dark:bg-navy-800/70 dark:text-slate-200',
    accent:
      'border-indigo-500/40 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300',
    warning:
      'border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-200',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-lg border px-2.5 py-1 font-mono text-xs font-medium',
        styles[variant],
        className
      )}
    >
      {label}
    </span>
  );
}
