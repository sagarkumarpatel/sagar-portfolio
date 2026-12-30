'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  FiArrowDownRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
} from 'react-icons/fi';
import { codingStats, education, personalInfo, skills } from '@/app/lib/data';
import type { LeetCodeDashboardData } from '@/app/api/leetcode/route';

function getISTTime(): string {
  const now = new Date();
  const formatted = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);
  return `${formatted} IST`;
}

export default function Hero() {
  const [localTime, setLocalTime] = useState<string>('--:--:-- IST');
  const [lc, setLc] = useState<LeetCodeDashboardData | null>(null);

  useEffect(() => {
    setLocalTime(getISTTime());
    const interval = setInterval(() => {
      setLocalTime(getISTTime());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/leetcode')
      .then((res) => (res.ok ? res.json() : null))
      .then((json: LeetCodeDashboardData | null) => {
        if (active && json) setLc(json);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const currentRating = lc?.rating ?? codingStats.leetcodeRating;
  const maxRating = lc?.maxRating ?? codingStats.leetcodeRating;
  const rankLabel = lc?.topPercentage != null
    ? `Top ${lc.topPercentage}%`
    : codingStats.leetcodeRank;
  const coreStackNames = skills.map((s) => s.name);

  const currentEdu = education[0];
  const studyingLabel = currentEdu
    ? `B.E., ${currentEdu.startDate}–${currentEdu.endDate}`
    : 'B.E., 2024–2028';

  return (
    <section aria-label="Introduction" className="pt-6 sm:pt-8">
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 xl:gap-4">
        {/* Main Left Feature Tile */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="tile-feature flex flex-col justify-between gap-8 lg:col-span-8"
        >
          {/* Top Row: Display Name + Right Meta Stack */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_240px] md:items-start md:gap-8">
            <h1 className="font-display text-[clamp(3.25rem,7.2vw,6.25rem)] leading-[0.94] tracking-tight text-[var(--ink)]">
              {personalInfo.name}
            </h1>

            {/* Right-aligned Meta Stack (matches reference Image 3) */}
            <dl className="flex flex-col divide-y divide-[var(--line-soft)] font-mono md:text-right">
              <div className="pb-3.5">
                <dt className="text-xs text-[var(--ink-muted)]">Local time</dt>
                <dd className="mt-1 text-sm font-medium text-[var(--ink)] tabular-nums">
                  {localTime}
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-xs text-[var(--ink-muted)]">Studying</dt>
                <dd className="mt-1 text-sm font-medium text-[var(--ink)] tabular-nums">
                  {studyingLabel}
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-xs text-[var(--ink-muted)]">Focus</dt>
                <dd className="mt-1 text-sm font-medium text-[var(--ink)] leading-snug">
                  Full-Stack, Scalable Systems, AI
                </dd>
              </div>
              <div className="pt-3.5">
                <dt className="text-xs text-[var(--ink-muted)]">Availability</dt>
                <dd className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-[var(--ink)]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
                  <span>Open to opportunities</span>
                </dd>
              </div>
            </dl>
          </div>

          {/* Middle: Role & Bio Summary */}
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
              {personalInfo.title}
            </p>
            <p className="max-w-[56ch] text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
              {personalInfo.shortIntro}
            </p>
          </div>

          {/* Bottom: CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brutal btn-brutal-accent"
            >
              <FiDownload size={15} />
              <span>Download Resume</span>
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="btn-brutal btn-brutal-outline"
            >
              <FiMail size={15} />
              <span>Email Me</span>
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brutal btn-brutal-outline"
            >
              <FiGithub size={15} />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brutal btn-brutal-outline"
            >
              <FiLinkedin size={15} />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        {/* Right Side: Single Portrait Image Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="tile-feature flex items-stretch justify-center p-4 sm:p-5 lg:col-span-4"
        >
          <div className="relative min-h-[360px] w-full overflow-hidden rounded-[var(--radius-standard)] border-[1.5px] border-[var(--line)] bg-[var(--tile-sunk)] lg:min-h-full">
            <Image
              src="/sagarkumar.png"
              alt={personalInfo.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 400px"
              className="object-cover object-top"
            />
          </div>
        </motion.div>

        {/* Bottom Row: Live LeetCode Rating Pill Card + Moving Core Stack Marquee */}
        <motion.a
          href="#problem-solving"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="group tile tile-interactive flex flex-col justify-between gap-5 lg:col-span-4"
        >
          <div className="flex items-start justify-between gap-3">
            <span className="inline-block rounded-[var(--radius-media)] border-[1.5px] border-[var(--line)] bg-[var(--accent)] px-4 py-1.5 font-mono text-3xl font-semibold leading-none text-[var(--on-accent)] tabular-nums">
              {currentRating}
            </span>
            <FiArrowDownRight
              size={20}
              className="shrink-0 text-[var(--ink-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[var(--ink)]"
            />
          </div>
          <div className="space-y-1">
            <p className="text-base font-medium text-[var(--ink)]">
              LeetCode current rating
            </p>
            <p className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
              All-time max {maxRating} | {rankLabel}
            </p>
          </div>
        </motion.a>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="tile flex flex-col justify-between gap-6 overflow-hidden bg-[var(--tile-sunk)] lg:col-span-8"
        >
          <span className="font-mono text-xs text-[var(--ink-muted)]">Core stack</span>

          <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <div className="animate-marquee gap-2.5 pr-2.5">
              {[...coreStackNames, ...coreStackNames].map((name, idx) => (
                <span
                  key={`${name}-${idx}`}
                  className="shrink-0 rounded-full border-[1.5px] border-[var(--line)] bg-[var(--tile)] px-4 py-1.5 font-mono text-xs font-medium text-[var(--ink)] whitespace-nowrap"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
