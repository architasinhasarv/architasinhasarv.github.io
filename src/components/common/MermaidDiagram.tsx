import { useEffect, useId, useState } from 'react';
import mermaid from 'mermaid';
import { useTheme, type Theme } from '@/context/ThemeContext';

let lastMermaidTheme: Theme | null = null;

function initMermaid(theme: Theme) {
  if (lastMermaidTheme === theme) return;
  if (theme === 'dark') {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'dark',
      securityLevel: 'loose',
      fontFamily: 'Inter, system-ui, sans-serif',
      themeVariables: {
        darkMode: true,
        background: '#0B1120',
        primaryColor: '#1E293B',
        primaryTextColor: '#F1F5F9',
        primaryBorderColor: '#6366F1',
        lineColor: '#64748B',
        secondaryColor: '#11192E',
        tertiaryColor: '#0F172A',
        actorBkg: '#1E293B',
        actorBorder: '#6366F1',
        actorTextColor: '#F8FAFC',
        signalColor: '#94A3B8',
        signalTextColor: '#E2E8F0',
      },
    });
  } else {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'default',
      securityLevel: 'loose',
      fontFamily: 'Inter, system-ui, sans-serif',
      themeVariables: {
        darkMode: false,
        background: '#F8FAFC',
        primaryColor: '#EEF2FF',
        primaryTextColor: '#0F172A',
        primaryBorderColor: '#6366F1',
        lineColor: '#64748B',
        secondaryColor: '#F1F5F9',
        tertiaryColor: '#FFFFFF',
        actorBkg: '#EEF2FF',
        actorBorder: '#6366F1',
        actorTextColor: '#0F172A',
        signalColor: '#475569',
        signalTextColor: '#0F172A',
      },
    });
  }
  lastMermaidTheme = theme;
}

interface MermaidDiagramProps {
  chart: string;
  caption?: string;
}

export function MermaidDiagram({ chart, caption }: MermaidDiagramProps) {
  const uniqueId = useId().replace(/:/g, '');
  const { theme } = useTheme();
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    initMermaid(theme);

    async function renderChart() {
      try {
        const { svg: renderedSvg } = await mermaid.render(
          `mermaid-${uniqueId}-${theme}`,
          chart
        );
        if (active) {
          setSvg(renderedSvg);
          setError(null);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Failed to render diagram');
        }
      }
    }

    renderChart();
    return () => {
      active = false;
    };
  }, [chart, uniqueId, theme]);

  if (error) {
    return (
      <div className="rounded-xl border border-amber-500/30 bg-amber-50 p-4 text-xs text-amber-900 dark:bg-amber-950/20 dark:text-amber-200">
        <p className="font-medium">Diagram preview unavailable</p>
        <pre className="mt-2 overflow-x-auto font-mono text-slate-700 dark:text-slate-300">
          {chart}
        </pre>
      </div>
    );
  }

  return (
    <figure className="w-full">
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-800/80 dark:bg-navy-950/90 sm:p-6">
        {svg ? (
          <div
            className="flex min-w-[320px] justify-center [&_svg]:h-auto [&_svg]:max-w-full"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ) : (
          <div className="flex h-48 items-center justify-center text-sm text-slate-500 dark:text-slate-400">
            Rendering architecture diagram...
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
