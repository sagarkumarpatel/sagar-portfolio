import { NextResponse } from 'next/server';
import { STATS_CONFIG } from '@/app/lib/config';
import { codingStats, personalInfo } from '@/app/lib/data';

export const revalidate = 3600; // Revalidate cached response every 1 hour

export interface LeetCodeContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface LeetCodeDashboardData {
  username: string;
  profileUrl: string;
  rating: number;
  maxRating: number;
  globalRanking: number | null;
  topPercentage: number | null;
  rankLabel: string;
  badge: string;
  contestsAttended: number;
  totalSolved: number;
  easySolved: number;
  easyTotal: number;
  mediumSolved: number;
  mediumTotal: number;
  hardSolved: number;
  hardTotal: number;
  streak: number;
  currentStreak: number;
  totalActiveDays: number;
  totalSubmissions: number;
  contributions: LeetCodeContributionDay[];
  source: 'live' | 'fallback';
  fetchedAt: string;
}

const LEETCODE_GRAPHQL_QUERY = `
  query userPortfolioStats($username: String!) {
    allQuestionsCount {
      difficulty
      count
    }
    matchedUser(username: $username) {
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
        }
      }
      userCalendar {
        streak
        totalActiveDays
        submissionCalendar
      }
    }
    userContestRanking(username: $username) {
      attendedContestsCount
      rating
      globalRanking
      topPercentage
      badge {
        name
      }
    }
    userContestRankingHistory(username: $username) {
      attended
      rating
    }
  }
`;

function toLevel(count: number, maxCount: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (maxCount <= 4) return Math.min(4, count) as 1 | 2 | 3 | 4;
  const ratio = count / maxCount;
  if (ratio <= 0.2) return 1;
  if (ratio <= 0.45) return 2;
  if (ratio <= 0.72) return 3;
  return 4;
}

function parseSubmissionCalendar(raw: unknown): {
  contributions: LeetCodeContributionDay[];
  totalSubmissions: number;
  currentStreak: number;
  computedActiveDays: number;
  computedMaxStreak: number;
} {
  let mapObj: Record<string, number> = {};
  try {
    if (typeof raw === 'string' && raw.trim()) {
      mapObj = JSON.parse(raw);
    } else if (raw && typeof raw === 'object') {
      mapObj = raw as Record<string, number>;
    }
  } catch {
    return {
      contributions: [],
      totalSubmissions: 0,
      currentStreak: 0,
      computedActiveDays: 0,
      computedMaxStreak: 0,
    };
  }

  // Normalize Unix-second timestamps into YYYY-MM-DD (UTC) counts
  const dailyCounts = new Map<string, number>();
  for (const [tsStr, val] of Object.entries(mapObj)) {
    const ts = Number(tsStr);
    const count = Number(val ?? 0);
    if (!Number.isFinite(ts) || !Number.isFinite(count) || count <= 0) continue;
    const isoDate = new Date(ts * 1000).toISOString().slice(0, 10);
    dailyCounts.set(isoDate, (dailyCounts.get(isoDate) || 0) + count);
  }

  // Build exact past-365-day array ending today (UTC)
  const now = new Date();
  const todayUtc = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const rawDays: { date: string; count: number }[] = [];

  for (let offset = 364; offset >= 0; offset -= 1) {
    const d = new Date(todayUtc.getTime() - offset * 86_400_000);
    const dateKey = d.toISOString().slice(0, 10);
    rawDays.push({ date: dateKey, count: dailyCounts.get(dateKey) || 0 });
  }

  const positiveCounts = rawDays.filter((d) => d.count > 0).map((d) => d.count).sort((a, b) => a - b);
  // Use 95th percentile cap so a single spike day doesn't wash out the whole year's green shades
  const capIndex = positiveCounts.length > 0 ? Math.floor((positiveCounts.length - 1) * 0.95) : 0;
  const scaleMax = positiveCounts.length > 0 ? Math.max(4, positiveCounts[capIndex]) : 4;

  let totalSubmissions = 0;
  let computedActiveDays = 0;
  let computedMaxStreak = 0;
  let running = 0;

  const contributions: LeetCodeContributionDay[] = rawDays.map((day) => {
    totalSubmissions += day.count;
    if (day.count > 0) {
      computedActiveDays += 1;
      running += 1;
      if (running > computedMaxStreak) computedMaxStreak = running;
    } else {
      running = 0;
    }
    return {
      date: day.date,
      count: day.count,
      level: toLevel(day.count, scaleMax),
    };
  });

  // Current streak: walk backward from today (allow today to be 0 if yesterday was active)
  let currentStreak = 0;
  let i = contributions.length - 1;
  if (i >= 0 && contributions[i].count === 0) i -= 1;
  while (i >= 0 && contributions[i].count > 0) {
    currentStreak += 1;
    i -= 1;
  }

  return {
    contributions,
    totalSubmissions,
    currentStreak,
    computedActiveDays,
    computedMaxStreak,
  };
}

function getFallbackData(username: string): LeetCodeDashboardData {
  return {
    username,
    profileUrl: personalInfo.leetcode || `https://leetcode.com/u/${username}/`,
    rating: codingStats.leetcodeRating,
    maxRating: codingStats.leetcodeRating,
    globalRanking: null,
    topPercentage: null,
    rankLabel: `${codingStats.leetcodeRank} global`,
    badge: codingStats.leetcodeRating >= 1850 ? 'Knight' : 'Solver',
    contestsAttended: 0,
    totalSolved: codingStats.leetcodeProblems,
    easySolved: 0,
    easyTotal: 850,
    mediumSolved: 0,
    mediumTotal: 1800,
    hardSolved: 0,
    hardTotal: 800,
    streak: 0,
    currentStreak: 0,
    totalActiveDays: 0,
    totalSubmissions: 0,
    contributions: [],
    source: 'fallback',
    fetchedAt: new Date().toISOString(),
  };
}

async function fetchFromGraphQL(username: string): Promise<LeetCodeDashboardData | null> {
  const res = await fetch('https://leetcode.com/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Referer: 'https://leetcode.com',
      'User-Agent': 'sagar-patel-portfolio',
    },
    body: JSON.stringify({
      query: LEETCODE_GRAPHQL_QUERY,
      variables: { username },
    }),
    next: { revalidate: STATS_CONFIG.revalidateSeconds },
  });

  if (!res.ok) return null;
  const json = await res.json();
  const matchedUser = json?.data?.matchedUser;
  if (!matchedUser) return null;

  const acList: { difficulty: string; count: number }[] =
    matchedUser?.submitStatsGlobal?.acSubmissionNum || [];
  const allList: { difficulty: string; count: number }[] =
    json?.data?.allQuestionsCount || [];

  const getCount = (list: { difficulty: string; count: number }[], diff: string) =>
    Number(list.find((item) => item.difficulty === diff)?.count ?? 0);

  const easySolved = getCount(acList, 'Easy');
  const mediumSolved = getCount(acList, 'Medium');
  const hardSolved = getCount(acList, 'Hard');
  const totalSolved =
    getCount(acList, 'All') || easySolved + mediumSolved + hardSolved || codingStats.leetcodeProblems;

  const contest = json?.data?.userContestRanking;
  const history: { attended: boolean; rating: number }[] =
    json?.data?.userContestRankingHistory || [];

  const rating = contest?.rating ? Math.round(Number(contest.rating)) : codingStats.leetcodeRating;
  const attendedRatings = history
    .filter((h) => h.attended && typeof h.rating === 'number')
    .map((h) => Math.round(h.rating));
  const maxRating =
    attendedRatings.length > 0 ? Math.max(...attendedRatings, rating) : rating;

  const topPercentage =
    typeof contest?.topPercentage === 'number'
      ? Number(contest.topPercentage.toFixed(1))
      : null;

  const calendar = parseSubmissionCalendar(matchedUser?.userCalendar?.submissionCalendar);

  return {
    username,
    profileUrl: `https://leetcode.com/u/${username}/`,
    rating,
    maxRating,
    globalRanking: contest?.globalRanking ? Number(contest.globalRanking) : null,
    topPercentage,
    rankLabel:
      topPercentage !== null ? `Top ${topPercentage}% global` : `${codingStats.leetcodeRank} global`,
    badge:
      contest?.badge?.name ||
      (maxRating >= 2200 ? 'Guardian' : maxRating >= 1850 ? 'Knight' : 'Active'),
    contestsAttended: Number(contest?.attendedContestsCount ?? attendedRatings.length ?? 0),
    totalSolved,
    easySolved,
    easyTotal: getCount(allList, 'Easy') || 850,
    mediumSolved,
    mediumTotal: getCount(allList, 'Medium') || 1800,
    hardSolved,
    hardTotal: getCount(allList, 'Hard') || 800,
    streak: Number(matchedUser?.userCalendar?.streak ?? calendar.computedMaxStreak ?? 0),
    currentStreak: calendar.currentStreak,
    totalActiveDays: Number(matchedUser?.userCalendar?.totalActiveDays ?? calendar.computedActiveDays ?? 0),
    totalSubmissions: calendar.totalSubmissions,
    contributions: calendar.contributions,
    source: 'live',
    fetchedAt: new Date().toISOString(),
  };
}

export async function GET() {
  const { username, apiUrl } = STATS_CONFIG.leetcode;

  try {
    // 1. Optional custom REST endpoint override (e.g. alfa-leetcode-api)
    if (apiUrl) {
      const base = apiUrl.replace(/\/$/, '');
      const [solvedRes, calendarRes] = await Promise.allSettled([
        fetch(`${base}/${encodeURIComponent(username)}/solved`, {
          next: { revalidate: STATS_CONFIG.revalidateSeconds },
        }),
        fetch(`${base}/${encodeURIComponent(username)}/calendar`, {
          next: { revalidate: STATS_CONFIG.revalidateSeconds },
        }),
      ]);
      if (solvedRes.status === 'fulfilled' && solvedRes.value.ok) {
        const solved = await solvedRes.value.json();
        const fallback = getFallbackData(username);
        let calData = {
          contributions: [] as LeetCodeContributionDay[],
          totalSubmissions: 0,
          currentStreak: 0,
          computedActiveDays: 0,
          computedMaxStreak: 0,
        };
        if (calendarRes.status === 'fulfilled' && calendarRes.value.ok) {
          const calJson = await calendarRes.value.json();
          calData = parseSubmissionCalendar(calJson?.submissionCalendar);
        }
        return NextResponse.json(
          {
            ...fallback,
            totalSolved: Number(solved.solvedProblem ?? fallback.totalSolved),
            easySolved: Number(solved.easySolved ?? fallback.easySolved),
            mediumSolved: Number(solved.mediumSolved ?? fallback.mediumSolved),
            hardSolved: Number(solved.hardSolved ?? fallback.hardSolved),
            streak: calData.computedMaxStreak,
            currentStreak: calData.currentStreak,
            totalActiveDays: calData.computedActiveDays,
            totalSubmissions: calData.totalSubmissions,
            contributions: calData.contributions,
            source: 'live',
            fetchedAt: new Date().toISOString(),
          } satisfies LeetCodeDashboardData,
          {
            headers: {
              'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=7200',
            },
          }
        );
      }
    }

    // 2. Default: LeetCode public GraphQL API
    const liveData = await fetchFromGraphQL(username);
    if (liveData) {
      return NextResponse.json(liveData, {
        headers: {
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=7200',
        },
      });
    }
  } catch {
    // Fall through to graceful static fallback
  }

  return NextResponse.json(getFallbackData(username), {
    headers: {
      'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=3600',
    },
  });
}
