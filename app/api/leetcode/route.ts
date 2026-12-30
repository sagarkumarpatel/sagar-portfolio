import { NextResponse } from 'next/server';
import { STATS_CONFIG } from '@/app/lib/config';
import { codingStats, personalInfo } from '@/app/lib/data';

export const revalidate = 3600; // Revalidate cached response every 1 hour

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
  totalActiveDays: number;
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
    totalActiveDays: 0,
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
    streak: Number(matchedUser?.userCalendar?.streak ?? 0),
    totalActiveDays: Number(matchedUser?.userCalendar?.totalActiveDays ?? 0),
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
      const res = await fetch(`${base}/${encodeURIComponent(username)}/solved`, {
        next: { revalidate: STATS_CONFIG.revalidateSeconds },
      });
      if (res.ok) {
        const solved = await res.json();
        const fallback = getFallbackData(username);
        return NextResponse.json(
          {
            ...fallback,
            totalSolved: Number(solved.solvedProblem ?? fallback.totalSolved),
            easySolved: Number(solved.easySolved ?? fallback.easySolved),
            mediumSolved: Number(solved.mediumSolved ?? fallback.mediumSolved),
            hardSolved: Number(solved.hardSolved ?? fallback.hardSolved),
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
