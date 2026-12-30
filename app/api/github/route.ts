import { NextResponse } from 'next/server';
import { STATS_CONFIG } from '@/app/lib/config';

export const revalidate = 3600; // Revalidate cached response every 1 hour

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubRepoSummary {
  name: string;
  description: string | null;
  url: string;
  stars: number;
  forks: number;
  language: string | null;
  updatedAt: string;
}

export interface GitHubDashboardData {
  username: string;
  profileUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
  totalStars: number;
  totalContributions: number;
  currentStreak: number;
  longestStreak: number;
  contributions: ContributionDay[];
  topLanguages: { name: string; count: number; percentage: number }[];
  topRepos: GitHubRepoSummary[];
  source: 'live' | 'partial' | 'fallback';
  fetchedAt: string;
}

function computeStreaks(days: ContributionDay[]): { currentStreak: number; longestStreak: number } {
  let longestStreak = 0;
  let running = 0;

  for (const day of days) {
    if (day.count > 0) {
      running += 1;
      if (running > longestStreak) longestStreak = running;
    } else {
      running = 0;
    }
  }

  // Current streak: walk backwards from the latest day (allowing today to be 0 if yesterday was active)
  let currentStreak = 0;
  let i = days.length - 1;
  if (i >= 0 && days[i].count === 0) i -= 1;
  while (i >= 0 && days[i].count > 0) {
    currentStreak += 1;
    i -= 1;
  }

  return { currentStreak, longestStreak };
}

export async function GET() {
  const { username, token, contributionsApi } = STATS_CONFIG.github;
  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'sagar-patel-portfolio',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let publicRepos = 0;
  let followers = 0;
  let following = 0;
  let totalStars = 0;
  let topLanguages: GitHubDashboardData['topLanguages'] = [];
  let topRepos: GitHubRepoSummary[] = [];
  let contributions: ContributionDay[] = [];
  let totalContributions = 0;
  let gotProfile = false;
  let gotContributions = false;

  // 1. Fetch profile + repos in parallel with contributions heatmap
  const [profileRes, reposRes, contribRes] = await Promise.allSettled([
    fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
      headers,
      next: { revalidate: STATS_CONFIG.revalidateSeconds },
    }),
    fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`, {
      headers,
      next: { revalidate: STATS_CONFIG.revalidateSeconds },
    }),
    fetch(`${contributionsApi.replace(/\/$/, '')}/${encodeURIComponent(username)}?y=last`, {
      next: { revalidate: STATS_CONFIG.revalidateSeconds },
    }),
  ]);

  if (profileRes.status === 'fulfilled' && profileRes.value.ok) {
    try {
      const profile = await profileRes.value.json();
      publicRepos = Number(profile.public_repos ?? 0);
      followers = Number(profile.followers ?? 0);
      following = Number(profile.following ?? 0);
      gotProfile = true;
    } catch {
      // Ignore parse error; fallback flags stay false
    }
  }

  if (reposRes.status === 'fulfilled' && reposRes.value.ok) {
    try {
      const repos = await reposRes.value.json();
      if (Array.isArray(repos)) {
        const langCounts = new Map<string, number>();
        const nonForks = repos.filter((r: any) => !r.fork);
        const sourceList = nonForks.length > 0 ? nonForks : repos;

        for (const repo of sourceList) {
          totalStars += Number(repo.stargazers_count ?? 0);
          if (repo.language) {
            langCounts.set(repo.language, (langCounts.get(repo.language) || 0) + 1);
          }
        }

        const totalLangRepos = Array.from(langCounts.values()).reduce((a, b) => a + b, 0) || 1;
        topLanguages = Array.from(langCounts.entries())
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([name, count]) => ({
            name,
            count,
            percentage: Math.round((count / totalLangRepos) * 100),
          }));

        topRepos = sourceList
          .sort(
            (a: any, b: any) =>
              Number(b.stargazers_count ?? 0) - Number(a.stargazers_count ?? 0) ||
              new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
          )
          .slice(0, 4)
          .map((repo: any) => ({
            name: String(repo.name),
            description: repo.description ? String(repo.description) : null,
            url: String(repo.html_url),
            stars: Number(repo.stargazers_count ?? 0),
            forks: Number(repo.forks_count ?? 0),
            language: repo.language ? String(repo.language) : null,
            updatedAt: String(repo.updated_at ?? ''),
          }));
      }
    } catch {
      // Ignore parse error
    }
  }

  if (contribRes.status === 'fulfilled' && contribRes.value.ok) {
    try {
      const data = await contribRes.value.json();
      if (Array.isArray(data?.contributions)) {
        contributions = data.contributions.map((d: any) => ({
          date: String(d.date),
          count: Number(d.count ?? 0),
          level: Math.min(4, Math.max(0, Number(d.level ?? 0))) as 0 | 1 | 2 | 3 | 4,
        }));
        totalContributions =
          typeof data?.total?.lastYear === 'number'
            ? data.total.lastYear
            : contributions.reduce((sum, d) => sum + d.count, 0);
        gotContributions = true;
      }
    } catch {
      // Ignore parse error
    }
  }

  const { currentStreak, longestStreak } = computeStreaks(contributions);

  const source: GitHubDashboardData['source'] =
    gotProfile && gotContributions
      ? 'live'
      : gotProfile || gotContributions
        ? 'partial'
        : 'fallback';

  const payload: GitHubDashboardData = {
    username,
    profileUrl: `https://github.com/${username}`,
    publicRepos,
    followers,
    following,
    totalStars,
    totalContributions,
    currentStreak,
    longestStreak,
    contributions,
    topLanguages,
    topRepos,
    source,
    fetchedAt: new Date().toISOString(),
  };

  return NextResponse.json(payload, {
    headers: {
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=7200',
    },
  });
}
