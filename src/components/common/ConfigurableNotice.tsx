import { Info } from 'lucide-react';

interface ConfigurableNoticeProps {
  title: string;
  description: string;
}

export function ConfigurableNotice({ title, description }: ConfigurableNoticeProps) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-amber-500/40 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-500/30 dark:bg-amber-950/20 dark:text-amber-100/90">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
      <div>
        <p className="font-medium text-amber-950 dark:text-amber-200">{title}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-amber-800 dark:text-amber-200/80">
          {description}
        </p>
      </div>
    </div>
  );
}
