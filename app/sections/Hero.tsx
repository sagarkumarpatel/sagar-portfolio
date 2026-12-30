'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  FiArrowUpRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
} from 'react-icons/fi';
import { codingStats, personalInfo, education } from '@/app/lib/data';

export default function Hero() {
  return (
    <section aria-label="Introduction" className="pt-6 sm:pt-8">
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 xl:gap-4">
        {/* Main Feature Tile */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="tile-feature flex flex-col justify-between gap-6 lg:col-span-8"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_220px] lg:items-start lg:gap-x-6 xl:grid-cols-[minmax(0,1fr)_260px] xl:gap-x-8">
            <div className="space-y-5">
              {/* Availability Pill */}
              <div className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[var(--line)] bg-[var(--tile-sunk)] px-3.5 py-1.5 font-mono text-xs text-[var(--ink)]">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Available for opportunities</span>
              </div>

              {/* Display Serif Name */}
              <h1 className="font-display text-[clamp(3rem,6.5vw,5.25rem)] leading-[0.95] tracking-tight text-[var(--ink)]">
                {personalInfo.name}
              </h1>

              {/* Role & Intro */}
              <div className="space-y-2.5">
                <p className="font-mono text-sm font-medium text-[var(--accent)]">
                  {personalInfo.title}
                </p>
                <p className="max-w-[54ch] text-base leading-relaxed text-[var(--ink-muted)]">
                  {personalInfo.shortIntro}
                </p>
              </div>
            </div>

            {/* Profile Photo Frame */}
            <div className="mx-auto w-48 sm:w-56 lg:mx-0 lg:w-full">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-standard)] border-[1.5px] border-[var(--line)] bg-[var(--tile-sunk)] shadow-[4px_4px_0_0_var(--line)]">
                <Image
                  src="/sagarkumar.png"
                  alt={personalInfo.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 224px, 260px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* CTA Buttons Row */}
          <div className="flex flex-wrap items-center gap-3 border-t border-[var(--line-soft)] pt-5">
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

        {/* Right Side Stacked Bento Tiles */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1 xl:gap-4">
          {/* Inverse Quick Stats Tile */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="tile-inverse flex flex-col justify-between gap-5"
          >
            <div className="flex items-center justify-between font-mono text-xs text-[var(--inverse-muted)]">
              <span>SNAPSHOT</span>
              <span>2026</span>
            </div>

            <div className="grid grid-cols-2 gap-4 font-mono">
              <div>
                <div className="text-3xl font-semibold text-[var(--accent)] tabular-nums">
                  {codingStats.leetcodeRating}
                </div>
                <div className="mt-0.5 text-xs text-[var(--inverse-muted)]">
                  LeetCode ({codingStats.leetcodeRank})
                </div>
              </div>
              <div>
                <div className="text-3xl font-semibold text-[var(--inverse-ink)] tabular-nums">
                  {codingStats.leetcodeProblems}+
                </div>
                <div className="mt-0.5 text-xs text-[var(--inverse-muted)]">
                  LC Solved
                </div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-[var(--inverse-ink)] tabular-nums">
                  {codingStats.skillrackProblems}+
                </div>
                <div className="mt-0.5 text-xs text-[var(--inverse-muted)]">
                  SkillRack Solved
                </div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-[var(--inverse-ink)] tabular-nums">
                  {codingStats.hackathonWins}
                </div>
                <div className="mt-0.5 text-xs text-[var(--inverse-muted)]">
                  Hackathon Wins
                </div>
              </div>
            </div>
          </motion.div>

          {/* Meta & Quick Links Tile */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="tile flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs text-[var(--ink-muted)]">
                <FiMapPin className="text-[var(--accent)]" size={14} />
                <span>{personalInfo.location}</span>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Education
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--ink)]">
                  {education[0]?.institution}
                </p>
                <p className="font-mono text-xs text-[var(--ink-muted)]">
                  {education[0]?.degree} · {education[0]?.startDate}–{education[0]?.endDate}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-[var(--line-soft)] pt-4">
              <a
                href="#work"
                className="chip hover:border-[var(--line)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors"
              >
                Selected work <FiArrowUpRight size={11} />
              </a>
              <a
                href="#problem-solving"
                className="chip hover:border-[var(--line)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors"
              >
                LeetCode <FiArrowUpRight size={11} />
              </a>
              <a
                href="#contact"
                className="chip hover:border-[var(--line)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors"
              >
                Contact <FiArrowUpRight size={11} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
