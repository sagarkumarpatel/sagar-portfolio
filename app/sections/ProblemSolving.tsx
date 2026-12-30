'use client';

import { useEffect, useMemo, useState } from 'react';
import { FiArrowUpRight, FiAward, FiCode, FiTrendingUp } from 'react-icons/fi';
import type { LeetCodeContributionDay, LeetCodeDashboardData } from '@/app/api/leetcode/route';
import { codingStats, personalInfo } from '@/app/lib/data';

const LC_LEVEL_STYLES: Record<number, string> = {
  0: 'bg-[var(--tile-sunk)]',
  1: 'bg-[#9be9a8] dark:bg-[#0e4429]',
  2: 'bg-[#40c463] dark:bg-[#006d32]',
  3: 'bg-[#30a14e] dark:bg-[#26a641]',
  4: 'bg-[#216e39] dark:bg-[#39d353]',
};

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

interface MonthGroup {
  key: string;
  label: string;
  leadingEmpty: number;
  days: LeetCodeContributionDay[];
}

function groupByMonth(contributions: LeetCodeContributionDay[]): MonthGroup[] {
  const groups: MonthGroup[] = [];
  for (const day of contributions) {
    const key = day.date.slice(0, 7); // YYYY-MM
    let current = groups[groups.length - 1];
    if (!current || current.key !== key) {
      const [year, month] = key.split('-').map(Number);
      const firstDayWeekday = new Date(Date.UTC(year, month - 1, Number(day.date.slice(8, 10)))).getUTCDay();
      current = {
        key,
        label: MONTH_NAMES[month - 1] || key,
        leadingEmpty: firstDayWeekday,
        days: [],
      };
      groups.push(current);
    }
    current.days.push(day);
  }
  return groups.length > 12 ? groups.slice(-12) : groups;
}

function DifficultyBar({
  label,
  solved,
  total,
  colorClass,
}: {
  label: string;
  solved: number;
  total: number;
  colorClass: string;
}) {
  const pct = total > 0 ? Math.min(100, Math.round((solved / total) * 100)) : 0;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between font-mono text-xs">
        <span className="text-[var(--ink)]">{label}</span>
        <span className="text-[var(--ink-muted)] tabular-nums">
          <strong className="text-[var(--ink)]">{solved}</strong> / {total}
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full border border-[var(--line-soft)] bg-[var(--tile-sunk)]">
        <div
          className={`h-full rounded-full transition-all duration-700 ${colorClass}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export default function ProblemSolving() {
  const [lc, setLc] = useState<LeetCodeDashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch('/api/leetcode')
      .then((res) => (res.ok ? res.json() : null))
      .then((json: LeetCodeDashboardData | null) => {
        if (active && json) setLc(json);
      })
      .catch(() => { })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const username = lc?.username || 'SagarPatel98212';
  const profileUrl = lc?.profileUrl || personalInfo.leetcode;
  const rating = lc?.rating ?? codingStats.leetcodeRating;
  const maxRating = lc?.maxRating ?? codingStats.leetcodeRating;
  const badge = lc?.badge ?? (rating >= 1850 ? 'Knight' : 'Solver');
  const contests = lc?.contestsAttended ?? 0;
  const totalSolved = lc?.totalSolved ?? codingStats.leetcodeProblems;
  const rankLabel = lc?.rankLabel ?? `${codingStats.leetcodeRank} global`;
  const monthGroups = useMemo(
    () => (lc?.contributions?.length ? groupByMonth(lc.contributions) : []),
    [lc?.contributions]
  );

  return (
    <section
      id="problem-solving"
      aria-labelledby="problem-solving-heading"
      className="mt-20 space-y-6 sm:mt-24"
    >
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <h2 id="problem-solving-heading" className="font-display text-2xl text-[var(--ink)]">
            Problem solving
          </h2>
          <p className="max-w-[62ch] text-base text-[var(--ink-muted)]">
            Competitive programming performance, live LeetCode dashboard, and profile links.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 xl:gap-4">
        {/* LeetCode Live Dashboard Card */}
        <div className="tile tile-interactive flex flex-col justify-between gap-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-mono text-sm font-medium text-[var(--ink)] flex items-center gap-2">
              <FiCode className="text-[var(--accent)]" size={16} />
              LeetCode
            </h3>
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-[var(--ink-muted)] hover:text-[var(--ink)]"
            >
              <span>
                @{username} ({loading ? 'loading…' : lc?.source === 'live' ? 'live' : 'snapshot'})
              </span>
              <FiArrowUpRight size={12} />
            </a>
          </div>

          <div className="space-y-6">
            {/* Hero Rating Pill */}
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col items-start gap-2">
                <span className="inline-block rounded-[var(--radius-media)] border-[1.5px] border-[var(--line)] bg-[var(--accent)] px-3.5 py-1.5 font-mono text-2xl font-semibold leading-none text-[var(--on-accent)] tabular-nums">
                  {rating}
                </span>
                <span className="text-sm font-medium text-[var(--ink)]">Current rating</span>
                <span className="font-mono text-xs text-[var(--ink-muted)]">{rankLabel}</span>
              </div>

              {lc && (lc.streak > 0 || lc.totalActiveDays > 0) && (
                <div className="flex gap-3 font-mono text-xs">
                  {lc.streak > 0 && (
                    <div className="rounded-[var(--radius-media)] border border-[var(--line-soft)] bg-[var(--tile-sunk)] px-3 py-2 text-center">
                      <div className="text-base font-medium text-[var(--ink)] tabular-nums">
                        {lc.streak}d
                      </div>
                      <div className="text-[11px] text-[var(--ink-muted)]">Max streak</div>
                    </div>
                  )}
                  {lc.totalActiveDays > 0 && (
                    <div className="rounded-[var(--radius-media)] border border-[var(--line-soft)] bg-[var(--tile-sunk)] px-3 py-2 text-center">
                      <div className="text-base font-medium text-[var(--ink)] tabular-nums">
                        {lc.totalActiveDays}
                      </div>
                      <div className="text-[11px] text-[var(--ink-muted)]">Active days</div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Key Metrics Row */}
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[var(--line-soft)] pt-4 font-mono sm:grid-cols-4">
              <div>
                <dt className="text-xs text-[var(--ink-muted)]">All-time max</dt>
                <dd className="mt-1 text-base font-medium text-[var(--ink)] tabular-nums sm:text-lg">
                  {maxRating}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--ink-muted)]">Badge</dt>
                <dd className="mt-1 text-base font-medium text-[var(--ink)] capitalize sm:text-lg">
                  {badge}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--ink-muted)]">Contests</dt>
                <dd className="mt-1 text-base font-medium text-[var(--ink)] tabular-nums sm:text-lg">
                  {contests > 0 ? contests : '—'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--ink-muted)]">Solved</dt>
                <dd className="mt-1 text-base font-medium text-[var(--ink)] tabular-nums sm:text-lg">
                  {totalSolved}
                </dd>
              </div>
            </dl>

            {/* Difficulty Breakdown Bars */}
            {lc && lc.easySolved + lc.mediumSolved + lc.hardSolved > 0 && (
              <div className="space-y-3 border-t border-[var(--line-soft)] pt-4">
                <DifficultyBar
                  label="Easy"
                  solved={lc.easySolved}
                  total={lc.easyTotal}
                  colorClass="bg-emerald-500"
                />
                <DifficultyBar
                  label="Medium"
                  solved={lc.mediumSolved}
                  total={lc.mediumTotal}
                  colorClass="bg-amber-500"
                />
                <DifficultyBar
                  label="Hard"
                  solved={lc.hardSolved}
                  total={lc.hardTotal}
                  colorClass="bg-rose-500"
                />
              </div>
            )}
          </div>
        </div>

        {/* SkillRack & Competitive Highlights Card */}
        <div className="tile tile-interactive flex flex-col justify-between gap-6 lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-mono text-sm font-medium text-[var(--ink)] flex items-center gap-2">
              <FiTrendingUp className="text-[var(--accent)]" size={16} />
              SkillRack &amp; Milestones
            </h3>
            <span className="font-mono text-xs text-[var(--ink-muted)]">verified profile</span>
          </div>

          <div className="space-y-6">
            <div className="flex flex-col items-start gap-2">
              <span className="inline-block rounded-[var(--radius-media)] border-[1.5px] border-[var(--line)] bg-[var(--inverse-bg)] px-3.5 py-1.5 font-mono text-2xl font-semibold leading-none text-[var(--inverse-ink)] tabular-nums">
                #{codingStats.skillrackRank.toLocaleString()}
              </span>
              <span className="text-sm font-medium text-[var(--ink)]">Global rank on SkillRack</span>
              <span className="font-mono text-xs text-[var(--ink-muted)]">
                Consistent daily DSA practice across platforms
              </span>
            </div>

            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[var(--line-soft)] pt-4 font-mono">
              <div>
                <dt className="text-xs text-[var(--ink-muted)]">SkillRack solved</dt>
                <dd className="mt-1 text-lg font-medium text-[var(--ink)] tabular-nums">
                  {codingStats.skillrackProblems}+
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--ink-muted)]">Total solved</dt>
                <dd className="mt-1 text-lg font-medium text-[var(--ink)] tabular-nums">
                  {totalSolved + codingStats.skillrackProblems}+
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--ink-muted)]">Hackathon wins</dt>
                <dd className="mt-1 text-lg font-medium text-[var(--ink)] tabular-nums">
                  {codingStats.hackathonWins}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--ink-muted)]">Projects built</dt>
                <dd className="mt-1 text-lg font-medium text-[var(--ink)] tabular-nums">
                  {codingStats.projectsCompleted}+
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex items-center justify-between border-t border-[var(--line-soft)] pt-4">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)]">
              <FiAward className="text-[var(--accent)]" size={14} />
              IIT Hyderabad Tech Expo &amp; AIML Winner
            </span>
          </div>
        </div>

        {/* LeetCode Past-Year Submission Heatmap Card */}
        <div className="tile flex flex-col justify-between gap-5 lg:col-span-12">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <h3 className="text-base font-medium text-[var(--ink)] flex flex-wrap items-baseline gap-1.5">
                <span className="font-mono text-xl font-semibold tabular-nums">
                  {loading ? '—' : (lc?.totalSubmissions ?? 0).toLocaleString()}
                </span>
                <span className="text-sm font-normal text-[var(--ink-muted)]">
                  submissions in the past year
                </span>
              </h3>
              <p className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                Total active days:{' '}
                <strong className="text-[var(--ink)]">
                  {loading ? '—' : lc?.totalActiveDays ?? 0}
                </strong>
                {' · '}
                Max streak:{' '}
                <strong className="text-[var(--ink)]">
                  {loading ? '—' : lc?.streak ?? 0}
                </strong>
                {(lc?.currentStreak ?? 0) > 0 && (
                  <>
                    {' · '}
                    Current streak:{' '}
                    <strong className="text-[var(--ink)]">{lc?.currentStreak}</strong>
                  </>
                )}
              </p>
            </div>

            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs text-[var(--ink-muted)] hover:text-[var(--ink)]"
            >
              <span className="inline-flex items-center gap-1.5">
                <span
                  className={`h-2 w-2 rounded-full ${
                    lc?.source === 'live' && monthGroups.length > 0
                      ? 'bg-emerald-500'
                      : 'bg-[var(--ink-muted)]'
                  }`}
                />
                {loading
                  ? 'fetching…'
                  : lc?.source === 'live' && monthGroups.length > 0
                    ? 'live'
                    : 'snapshot'}
              </span>
              <FiArrowUpRight size={12} />
            </a>
          </div>

          {loading ? (
            <div className="h-[118px] w-full animate-pulse rounded-[var(--radius-media)] border border-[var(--line-soft)] bg-[var(--tile-sunk)]" />
          ) : monthGroups.length > 0 ? (
            <div className="space-y-3">
              <div className="overflow-x-auto pb-1">
                <div className="inline-flex items-end gap-2.5 lg:flex lg:w-full lg:justify-between">
                  {monthGroups.map((group) => (
                    <div key={group.key} className="flex flex-col items-center gap-1.5 shrink-0">
                      <div className="grid grid-flow-col grid-rows-7 gap-[3px]">
                        {Array.from({ length: group.leadingEmpty }).map((_, emptyIdx) => (
                          <span
                            key={`empty-${group.key}-${emptyIdx}`}
                            className="block h-[11px] w-[11px]"
                            aria-hidden="true"
                          />
                        ))}
                        {group.days.map((day) => (
                          <span
                            key={day.date}
                            title={`${day.count} submission${day.count === 1 ? '' : 's'} on ${day.date}`}
                            className={`block h-[11px] w-[11px] rounded-[2px] border border-black/5 dark:border-white/5 ${LC_LEVEL_STYLES[day.level]}`}
                          />
                        ))}
                      </div>
                      <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                        {group.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--ink-muted)]">
                <span>Hover any square for daily submissions</span>
                <div className="flex items-center gap-1.5">
                  <span>Less</span>
                  {[0, 1, 2, 3, 4].map((lvl) => (
                    <span
                      key={lvl}
                      className={`h-[10px] w-[10px] rounded-[2px] border border-black/5 dark:border-white/5 ${LC_LEVEL_STYLES[lvl]}`}
                    />
                  ))}
                  <span>More</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-[var(--radius-media)] border border-dashed border-[var(--line-soft)] bg-[var(--tile-sunk)] p-6 text-center font-mono text-xs text-[var(--ink-muted)]">
              Submission heatmap is temporarily unavailable. Visit{' '}
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink)] underline decoration-[var(--accent)] underline-offset-4"
              >
                leetcode.com/u/{username}
              </a>
              .
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
