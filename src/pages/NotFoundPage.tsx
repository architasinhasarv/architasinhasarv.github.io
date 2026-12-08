import { Link } from 'react-router-dom';
import { ArrowLeft, Terminal } from 'lucide-react';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('404 — Page Not Found | Archita Sinha');

  return (
    <section className="section-container flex min-h-[70vh] items-center justify-center py-20">
      <div className="glass-card max-w-md p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-500/40 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
          <Terminal className="h-6 w-6" />
        </div>
        <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          HTTP 404
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white">
          Route Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/" className="btn-primary mt-6">
          <ArrowLeft className="h-4 w-4" />
          Return Home
        </Link>
      </div>
    </section>
  );
}
