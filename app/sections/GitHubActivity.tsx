'use client';

import { useEffect, useState } from 'react';
import { FiGithub, FiStar, FiGitBranch, FiArrowUpRight, FiBookOpen } from 'react-icons/fi';
import type { GitHubDashboardData } from '@/app/api/github/route';
import { personalInfo } from '@/app/lib/data';

const LEVEL_STYLES: Record<number, string> = {
  0: 'bg-[var(--tile-sunk)]',
  1: 'bg-[color-mix(in_oklab,var(--accent)_28%,var(--tile-sunk))]',
  2: 'bg-[color-mix(in_oklab,var(--accent)_52%,var(--tile-sunk))]',
  3: 'bg-[color-mix(in_oklab,var(--accent)_76%,var(--tile-sunk))]',
  4: 'bg-[var(--accent)]',
};

const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Kotlin: '#A97BFF',
};

export default function GitHubActivity() {
  const [data, setData] = useState<GitHubDashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch('/api/github')
      .then((res) => (res.ok ? res.json() : null))
      .then((json: GitHubDashboardData | null) => {
        if (active && json) setData(json);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const username = data?.username || 'sagarkumarpatel';
  const profileUrl = data?.profileUrl || personalInfo.github;

  return (
    <section id="github" aria-labelledby="github-heading" className="mt-20 space-y-6 sm:mt-24">
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <h2 id="github-heading" className="font-display text-2xl text-[var(--ink)]">
            GitHub activity
          </h2>
          <p className="max-w-[62ch] text-base text-[var(--ink-muted)]">
            Live contribution heatmap, languages, and recent repositories.
          </p>
        </div>
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--ink)] underline decoration-[var(--line-soft)] underline-offset-4 hover:decoration-[var(--accent)]"
        >
          <FiGithub size={14} />
          <span>@{username}</span>
          <FiArrowUpRight size={13} />
        </a>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 xl:gap-4">
        {/* Main Heatmap Tile */}
        <div className="tile flex flex-col justify-between gap-6 lg:col-span-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border-[1.5px] border-[var(--line)] bg-[var(--tile-sunk)] text-[var(--ink)]">
                <FiGithub size={16} />
              </span>
              <h3 className="font-mono text-sm font-medium text-[var(--ink)]">
                Contributions (last 12 months)
              </h3>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs text-[var(--ink-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <span
                  className={`h-2 w-2 rounded-full ${
                    data?.source === 'live'
                      ? 'bg-emerald-500'
                      : data?.source === 'partial'
                        ? 'bg-amber-500'
                        : 'bg-[var(--ink-muted)]'
                  }`}
                />
                {loading ? 'fetching…' : data?.source === 'live' ? 'live' : data?.source || 'offline'}
              </span>
            </div>
          </div>

          {/* KPI Stats Row */}
          <dl className="grid grid-cols-2 gap-4 border-y border-[var(--line-soft)] py-4 font-mono sm:grid-cols-4 lg:grid-cols-5">
            <div>
              <dt className="text-xs text-[var(--ink-muted)]">Contributions</dt>
              <dd className="mt-1 text-xl font-medium text-[var(--ink)] tabular-nums">
                {loading ? '—' : (data?.totalContributions ?? 0).toLocaleString()}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--ink-muted)]">Public repos</dt>
              <dd className="mt-1 text-xl font-medium text-[var(--ink)] tabular-nums">
                {loading ? '—' : data?.publicRepos ?? 0}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--ink-muted)]">Total stars</dt>
              <dd className="mt-1 text-xl font-medium text-[var(--ink)] tabular-nums">
                {loading ? '—' : data?.totalStars ?? 0}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--ink-muted)]">Longest streak</dt>
              <dd className="mt-1 text-xl font-medium text-[var(--ink)] tabular-nums">
                {loading ? '—' : `${data?.longestStreak ?? 0}d`}
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="text-xs text-[var(--ink-muted)]">Followers</dt>
              <dd className="mt-1 text-xl font-medium text-[var(--ink)] tabular-nums">
                {loading ? '—' : data?.followers ?? 0}
              </dd>
            </div>
          </dl>

          {/* Heatmap Grid */}
          {loading ? (
            <div className="h-[112px] w-full animate-pulse rounded-[var(--radius-media)] bg-[var(--tile-sunk)] border border-[var(--line-soft)]" />
          ) : data?.contributions && data.contributions.length > 0 ? (
            <div className="space-y-2.5">
              <div className="overflow-x-auto pb-1">
                <div className="inline-grid grid-flow-col grid-rows-7 gap-[3px] lg:grid lg:w-full lg:auto-cols-fr">
                  {data.contributions.slice(-371).map((day) => (
                    <span
                      key={day.date}
                      title={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}`}
                      className={`block h-[11px] w-[11px] rounded-[3px] border border-[var(--line-soft)] lg:aspect-square lg:h-auto lg:w-full ${LEVEL_STYLES[day.level]}`}
                    />
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--ink-muted)]">
                <span>
                  Current streak: <strong className="text-[var(--ink)]">{data.currentStreak} day{data.currentStreak === 1 ? '' : 's'}</strong>
                </span>
                <div className="flex items-center gap-1.5">
                  <span>Less</span>
                  {[0, 1, 2, 3, 4].map((lvl) => (
                    <span
                      key={lvl}
                      className={`h-[10px] w-[10px] rounded-[2px] border border-[var(--line-soft)] ${LEVEL_STYLES[lvl]}`}
                    />
                  ))}
                  <span>More</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-[var(--radius-media)] border border-dashed border-[var(--line-soft)] bg-[var(--tile-sunk)] p-6 text-center font-mono text-xs text-[var(--ink-muted)]">
              Contribution data is temporarily unavailable. Check back soon or visit{' '}
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink)] underline decoration-[var(--accent)] underline-offset-4"
              >
                github.com/{username}
              </a>
              .
            </div>
          )}
        </div>

        {/* Top Languages Tile */}
        {data?.topLanguages && data.topLanguages.length > 0 && (
          <div className="tile flex flex-col gap-4 lg:col-span-4">
            <h3 className="font-mono text-sm font-medium text-[var(--ink)]">Top languages</h3>
            <div className="flex h-3 w-full overflow-hidden rounded-full border-[1.5px] border-[var(--line)] bg-[var(--tile-sunk)]">
              {data.topLanguages.map((lang) => (
                <div
                  key={lang.name}
                  style={{
                    width: `${lang.percentage}%`,
                    backgroundColor: LANG_COLORS[lang.name] || 'var(--accent)',
                  }}
                  title={`${lang.name}: ${lang.percentage}%`}
                />
              ))}
            </div>
            <ul className="space-y-2.5">
              {data.topLanguages.map((lang) => (
                <li
                  key={lang.name}
                  className="flex items-center justify-between font-mono text-xs"
                >
                  <span className="flex items-center gap-2 text-[var(--ink)]">
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-[var(--line)]"
                      style={{ backgroundColor: LANG_COLORS[lang.name] || 'var(--accent)' }}
                    />
                    {lang.name}
                  </span>
                  <span className="text-[var(--ink-muted)] tabular-nums">
                    {lang.percentage}% · {lang.count} repos
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Top Repositories Tile */}
        {data?.topRepos && data.topRepos.length > 0 && (
          <div className="tile flex flex-col gap-4 lg:col-span-8">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-sm font-medium text-[var(--ink)]">
                Active repositories
              </h3>
              <span className="font-mono text-xs text-[var(--ink-muted)]">
                sorted by stars &amp; recency
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {data.topRepos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group tile-interactive flex flex-col justify-between gap-3 rounded-[var(--radius-media)] border-[1.5px] border-[var(--line)] bg-[var(--tile-sunk)] p-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 font-mono text-sm font-medium text-[var(--ink)] group-hover:text-[var(--accent)] truncate">
                        <FiBookOpen size={14} className="shrink-0" />
                        <span className="truncate">{repo.name}</span>
                      </span>
                      <FiArrowUpRight size={14} className="shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--ink)]" />
                    </div>
                    <p className="text-xs text-[var(--ink-muted)] line-clamp-2">
                      {repo.description || 'No description provided.'}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-[11px] text-[var(--ink-muted)]">
                    {repo.language && (
                      <span className="flex items-center gap-1">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: LANG_COLORS[repo.language] || 'var(--accent)' }}
                        />
                        {repo.language}
                      </span>
                    )}
                    <span className="flex items-center gap-1 tabular-nums">
                      <FiStar size={11} />
                      {repo.stars}
                    </span>
                    <span className="flex items-center gap-1 tabular-nums">
                      <FiGitBranch size={11} />
                      {repo.forks}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
