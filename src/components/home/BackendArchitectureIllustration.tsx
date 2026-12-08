import { motion } from 'framer-motion';
import { Database, GitBranch, Lock, Server, Workflow } from 'lucide-react';

export function BackendArchitectureIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="glass-card relative overflow-hidden p-5 sm:p-6"
    >
      {/* Top window bar */}
      <div className="mb-5 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800/80">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-indigo-500/80" />
          <span className="ml-2 font-mono text-xs text-slate-500 dark:text-slate-400">
            system-topology.go
          </span>
        </div>
        <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-emerald-700 dark:text-emerald-300">
          illustrative
        </span>
      </div>

      {/* Architecture nodes */}
      <div className="space-y-4">
        {/* Layer 1: API Gateway */}
        <div className="rounded-xl border border-indigo-500/30 bg-slate-50 p-3.5 dark:bg-navy-950/90">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
                <Lock className="h-4 w-4" />
              </div>
              <div>
                <p className="font-mono text-xs font-semibold text-slate-900 dark:text-white">
                  API Gateway &amp; Auth
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  REST (Gin) · GraphQL (GQLGen) · JWT / RBAC
                </p>
              </div>
            </div>
            <span className="font-mono text-[11px] text-indigo-600 dark:text-indigo-300">
              :443
            </span>
          </div>
        </div>

        {/* Connector */}
        <div className="flex justify-center">
          <div className="h-4 w-px bg-gradient-to-b from-indigo-500/60 to-purple-500/60" />
        </div>

        {/* Layer 2: Microservices */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-navy-950/80">
            <div className="flex items-center gap-2">
              <Server className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
                Core Services
              </span>
            </div>
            <p className="mt-1.5 text-[11px] text-slate-600 dark:text-slate-400">
              Golang · Node.js · Python
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-navy-950/80">
            <div className="flex items-center gap-2">
              <Workflow className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              <span className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
                Async Workers
              </span>
            </div>
            <p className="mt-1.5 text-[11px] text-slate-600 dark:text-slate-400">
              gocron · Scheduled Jobs
            </p>
          </div>
        </div>

        {/* Connector */}
        <div className="flex justify-center">
          <div className="h-4 w-px bg-gradient-to-b from-purple-500/60 to-cyan-500/60" />
        </div>

        {/* Layer 3: Data & AI */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-center dark:border-slate-800 dark:bg-navy-950/80">
            <Database className="mx-auto h-4 w-4 text-cyan-600 dark:text-cyan-400" />
            <p className="mt-1 font-mono text-[11px] font-medium text-slate-800 dark:text-slate-200">
              PostgreSQL
            </p>
            <p className="text-[10px] text-slate-500">MySQL</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-center dark:border-slate-800 dark:bg-navy-950/80">
            <Database className="mx-auto h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <p className="mt-1 font-mono text-[11px] font-medium text-slate-800 dark:text-slate-200">
              MongoDB
            </p>
            <p className="text-[10px] text-slate-500">Redis Cache</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-center dark:border-slate-800 dark:bg-navy-950/80">
            <GitBranch className="mx-auto h-4 w-4 text-purple-600 dark:text-purple-400" />
            <p className="mt-1 font-mono text-[11px] font-medium text-slate-800 dark:text-slate-200">
              Vector DB
            </p>
            <p className="text-[10px] text-slate-500">Ollama AI</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
