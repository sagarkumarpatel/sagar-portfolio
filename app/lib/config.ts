import { personalInfo } from './data';

function extractGitHubUsername(url: string): string {
  const match = url.match(/github\.com\/([^/?#]+)/i);
  return match ? match[1] : 'sagarkumarpatel';
}

function extractLeetCodeUsername(url: string): string {
  const match = url.match(/leetcode\.com\/(?:u\/)?([^/?#]+)/i);
  return match ? match[1] : 'SagarPatel98212';
}

/**
 * Central configuration for external stats APIs.
 * Override any value via environment variables in `.env.local` (or Vercel dashboard).
 */
export const STATS_CONFIG = {
  github: {
    username:
      process.env.NEXT_PUBLIC_GITHUB_USERNAME ||
      process.env.GITHUB_USERNAME ||
      extractGitHubUsername(personalInfo.github),
    token: process.env.GITHUB_TOKEN || '',
    contributionsApi:
      process.env.GITHUB_CONTRIBUTIONS_API ||
      'https://github-contributions-api.jogruber.de/v4',
  },
  leetcode: {
    username:
      process.env.NEXT_PUBLIC_LEETCODE_USERNAME ||
      process.env.LEETCODE_USERNAME ||
      extractLeetCodeUsername(personalInfo.leetcode),
    // Optional custom REST proxy/mirror (e.g. alfa-leetcode-api). Leave empty to use LeetCode GraphQL directly.
    apiUrl: process.env.LEETCODE_API_URL || '',
  },
  // Cache duration in seconds (default: 1 hour)
  revalidateSeconds: 3600,
};
