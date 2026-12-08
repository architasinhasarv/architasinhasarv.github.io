import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ExternalLink,
  GitFork,
  Github,
  Loader2,
  Star,
} from 'lucide-react';
import { profileConfig } from '@/data/profile';
import type { GitHubRepo, GitHubUser } from '@/types/portfolio';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ConfigurableNotice } from '@/components/common/ConfigurableNotice';

export function GitHubSection() {
  const configuredUsername = profileConfig.github.username || '';
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!configuredUsername) return;

    const controller = new AbortController();

    async function fetchGitHubData() {
      setLoading(true);
      setError(null);
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(configuredUsername)}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(
              configuredUsername
            )}/repos?sort=updated&per_page=6`,
            { signal: controller.signal }
          ),
        ]);

        if (!userRes.ok) {
          throw new Error(`Unable to load GitHub profile (HTTP ${userRes.status})`);
        }
        if (!reposRes.ok) {
          throw new Error(`Unable to load repositories (HTTP ${reposRes.status})`);
        }

        const userData = (await userRes.json()) as GitHubUser;
        const repoData = (await reposRes.json()) as GitHubRepo[];

        setUser(userData);
        setRepos(repoData);
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setError(err instanceof Error ? err.message : 'Failed to fetch GitHub data');
        }
      } finally {
        setLoading(false);
      }
    }

    fetchGitHubData();
    return () => controller.abort();
  }, [configuredUsername]);

  return (
    <section id="github" className="py-20 sm:py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Open Source & Code"
          title="GitHub Activity"
          description="Live public repositories and profile details fetched directly from GitHub's public REST API when a username is configured."
        />

        {!configuredUsername ? (
          <div className="glass-card p-6 sm:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-slate-300 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-300">
                  <Github className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    GitHub Username Not Configured
                  </h3>
                  <p className="mt-1 max-w-xl text-sm text-slate-600 dark:text-slate-400">
                    Set{' '}
                    <code className="text-indigo-600 dark:text-indigo-300">
                      VITE_GITHUB_USERNAME
                    </code>{' '}
                    in your{' '}
                    <code className="text-indigo-600 dark:text-indigo-300">.env.local</code>{' '}
                    file or update{' '}
                    <code className="text-indigo-600 dark:text-indigo-300">
                      src/data/profile.ts
                    </code>{' '}
                    to automatically display your public profile, repositories, languages,
                    stars, and forks.
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-xl border border-slate-300 bg-slate-100 px-4 py-2 font-mono text-xs text-slate-600 dark:border-slate-700/80 dark:bg-navy-950 dark:text-slate-400">
                {profileConfig.github.placeholderText}
              </span>
            </div>

            <div className="mt-6">
              <ConfigurableNotice
                title="No fabricated repositories"
                description="This section intentionally avoids displaying mock repositories or fake contribution graphs until your real GitHub username is configured."
              />
            </div>
          </div>
        ) : loading ? (
          <div className="glass-card flex items-center justify-center gap-3 p-12 text-slate-600 dark:text-slate-300">
            <Loader2 className="h-5 w-5 animate-spin text-indigo-500 dark:text-indigo-400" />
            <span className="text-sm">Loading GitHub profile and repositories...</span>
          </div>
        ) : error ? (
          <div className="glass-card border-rose-500/30 p-6">
            <div className="flex items-start gap-3 text-rose-800 dark:text-rose-200">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500 dark:text-rose-400" />
              <div>
                <h3 className="font-display text-base font-semibold">
                  Could not load GitHub data
                </h3>
                <p className="mt-1 text-sm text-rose-700 dark:text-rose-200/80">{error}</p>
                <a
                  href={profileConfig.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-300 dark:hover:text-indigo-200"
                >
                  Open GitHub Profile Directly
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {user && (
              <div className="glass-card flex flex-wrap items-center justify-between gap-4 p-6">
                <div className="flex items-center gap-4">
                  <img
                    src={user.avatar_url}
                    alt={`${user.login} avatar`}
                    loading="lazy"
                    className="h-14 w-14 rounded-2xl border border-slate-300 object-cover dark:border-slate-700"
                  />
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {user.name || user.login}
                    </h3>
                    <p className="font-mono text-xs text-indigo-600 dark:text-indigo-400">
                      @{user.login}
                    </p>
                    {user.bio && (
                      <p className="mt-1 max-w-xl text-xs text-slate-600 dark:text-slate-400">
                        {user.bio}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-center dark:border-slate-800 dark:bg-navy-950/80">
                    <p className="font-mono text-base font-semibold text-slate-900 dark:text-white">
                      {user.public_repos}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Public Repos
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-center dark:border-slate-800 dark:bg-navy-950/80">
                    <p className="font-mono text-base font-semibold text-slate-900 dark:text-white">
                      {user.followers}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Followers
                    </p>
                  </div>
                  <a
                    href={user.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <Github className="h-4 w-4" />
                    View Profile
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            )}

            {repos.length === 0 ? (
              <div className="glass-card p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                No public repositories found for @{configuredUsername}.
              </div>
            ) : (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-card-hover flex flex-col justify-between p-5"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-mono text-sm font-semibold text-slate-900 dark:text-white">
                          {repo.name}
                        </h4>
                        <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
                      </div>
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {repo.description || 'No repository description provided.'}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
                      <span className="font-mono text-indigo-600 dark:text-indigo-300">
                        {repo.language || 'Code'}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
                          {repo.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="h-3.5 w-3.5 text-slate-400" />
                          {repo.forks_count}
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
