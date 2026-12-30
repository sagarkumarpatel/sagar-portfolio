'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBriefcase, FiTarget, FiAward, FiMapPin, FiMail } from 'react-icons/fi';
import { personalInfo, education, codingStats } from '@/app/lib/data';
import Counter from '@/app/components/ui/Counter';

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const stats = [
    { label: 'LeetCode Rating', value: codingStats.leetcodeRating, suffix: '', icon: FiAward },
    { label: 'Problems Solved', value: codingStats.leetcodeProblems, suffix: '+', icon: FiTarget },
    { label: 'Projects Completed', value: codingStats.projectsCompleted, suffix: '+', icon: FiBriefcase },
  ];

  return (
    <section
      id="about"
      ref={ref}
      aria-labelledby="about-heading"
      className="mt-20 space-y-6 sm:mt-24"
    >
      <div className="space-y-2">
        <h2 id="about-heading" className="font-display text-2xl text-[var(--ink)]">
          About and education
        </h2>
        <p className="max-w-[62ch] text-base text-[var(--ink-muted)]">
          Background, goals, and what drives my engineering work.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 xl:gap-4">
        {/* Bio Tile */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="tile flex flex-col justify-between gap-6 lg:col-span-7"
        >
          <div className="space-y-4">
            <h3 className="font-mono text-sm font-medium text-[var(--ink)]">Who am I?</h3>
            <p className="text-base leading-relaxed text-[var(--ink-muted)]">
              I&apos;m a passionate Full Stack Developer and AI enthusiast currently pursuing my
              Bachelor&apos;s in Engineering at Sri Eshwar College of Engineering, Coimbatore.
              With a strong foundation in computer science and a knack for building scalable
              web applications, I strive to create impactful solutions that solve real-world problems.
            </p>
            <p className="text-base leading-relaxed text-[var(--ink-muted)]">
              My journey in tech started with competitive programming, where I achieved a
              LeetCode rating of 1928 (Top 11% globally). This problem-solving mindset has
              been instrumental in my development work, helping me build efficient and
              optimized applications.
            </p>
          </div>

          <div className="rounded-[var(--radius-media)] border-[1.5px] border-[var(--line)] bg-[var(--tile-sunk)] p-4">
            <h4 className="mb-2 flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
              <FiTarget size={14} />
              Career Objective
            </h4>
            <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
              To leverage my full-stack development skills and problem-solving expertise
              in a challenging software engineering role at a product-based company,
              where I can contribute to building innovative solutions and grow as a
              technologist.
            </p>
          </div>
        </motion.div>

        {/* Right Column: Personal Info + Stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="flex flex-col gap-3 lg:col-span-5 xl:gap-4"
        >
          <div className="tile space-y-4">
            <h3 className="font-mono text-sm font-medium text-[var(--ink)]">Personal info</h3>
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 font-mono text-xs">
              <div>
                <dt className="text-[var(--ink-muted)]">Full Name</dt>
                <dd className="mt-0.5 text-sm font-medium text-[var(--ink)] font-sans">
                  {personalInfo.name}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--ink-muted)]">Current CGPA</dt>
                <dd className="mt-0.5 text-sm font-medium text-[var(--accent)]">
                  {education[0].score}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-[var(--ink-muted)] flex items-center gap-1">
                  <FiMail size={12} /> Email
                </dt>
                <dd className="mt-0.5 text-sm font-medium text-[var(--ink)] break-all font-sans">
                  {personalInfo.email}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-[var(--ink-muted)] flex items-center gap-1">
                  <FiMapPin size={12} /> Location
                </dt>
                <dd className="mt-0.5 text-sm font-medium text-[var(--ink)] font-sans">
                  {personalInfo.location}
                </dd>
              </div>
            </dl>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="tile tile-interactive flex flex-col items-center justify-center p-4 text-center"
              >
                <stat.icon className="mb-2 text-[var(--accent)]" size={18} />
                <div className="font-mono text-xl font-semibold text-[var(--ink)] tabular-nums">
                  <Counter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-0.5 font-mono text-[10px] text-[var(--ink-muted)]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* What Drives Me Tile */}
        <div className="tile lg:col-span-12">
          <h3 className="mb-4 font-mono text-sm font-medium text-[var(--ink)]">What drives me</h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-[var(--radius-media)] border border-[var(--line-soft)] bg-[var(--tile-sunk)] p-4">
              <div className="mb-2 font-mono text-xs font-medium text-[var(--accent)]">01 · PROBLEM SOLVING</div>
              <p className="text-sm text-[var(--ink-muted)]">
                I love tackling complex challenges and optimizing solutions for better performance.
              </p>
            </div>
            <div className="rounded-[var(--radius-media)] border border-[var(--line-soft)] bg-[var(--tile-sunk)] p-4">
              <div className="mb-2 font-mono text-xs font-medium text-[var(--accent)]">02 · CONTINUOUS LEARNING</div>
              <p className="text-sm text-[var(--ink-muted)]">
                Technology evolves rapidly, and I&apos;m committed to staying at the cutting edge.
              </p>
            </div>
            <div className="rounded-[var(--radius-media)] border border-[var(--line-soft)] bg-[var(--tile-sunk)] p-4">
              <div className="mb-2 font-mono text-xs font-medium text-[var(--accent)]">03 · IMPACTFUL PRODUCTS</div>
              <p className="text-sm text-[var(--ink-muted)]">
                I aim to create solutions that make a difference in people&apos;s lives.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
