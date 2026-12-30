'use client';

import { FiBook, FiMapPin, FiCalendar, FiStar } from 'react-icons/fi';
import { education } from '@/app/lib/data';

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="mt-8 space-y-4"
    >
      <div className="flex items-center justify-between">
        <h3 id="education-heading" className="font-mono text-sm font-medium text-[var(--ink)]">
          Education
        </h3>
        <span className="font-mono text-xs text-[var(--ink-muted)]">
          Academic journey &amp; qualifications
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3 xl:gap-4">
        {education.map((edu, index) => (
          <article
            key={edu.id}
            className={`tile tile-interactive flex flex-col justify-between gap-4 ${
              index === 0 ? 'md:col-span-3 lg:col-span-2' : 'lg:col-span-1'
            }`}
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h4 className="font-display text-lg text-[var(--ink)] leading-snug">
                    {edu.degree}
                  </h4>
                  <p className="mt-0.5 font-mono text-xs font-medium text-[var(--accent)]">
                    {edu.institution}
                  </p>
                </div>
                {edu.score && (
                  <span className="rounded-full border-[1.5px] border-[var(--line)] bg-[var(--accent)] px-3 py-0.5 font-mono text-xs font-medium text-[var(--on-accent)] tabular-nums">
                    {edu.score}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-3 font-mono text-xs text-[var(--ink-muted)]">
                <span className="inline-flex items-center gap-1">
                  <FiMapPin className="text-[var(--accent)]" size={12} />
                  {edu.location}
                </span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <FiCalendar className="text-[var(--accent)]" size={12} />
                  {edu.startDate} – {edu.endDate}
                </span>
              </div>
            </div>

            {edu.coursework && edu.coursework.length > 0 && (
              <div className="space-y-2 border-t border-[var(--line-soft)] pt-3">
                <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  <FiBook className="text-[var(--accent)]" size={12} />
                  Coursework
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {edu.coursework.map((course) => (
                    <span key={course} className="chip">
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </article>
        ))}

        {/* Academic Highlights Card */}
        <div className="tile-inverse flex flex-col justify-between gap-4 md:col-span-3 lg:col-span-1">
          <h4 className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
            <FiStar size={14} />
            Academic Highlights
          </h4>
          <ul className="space-y-2.5 text-sm text-[var(--inverse-ink)]">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              Consistent academic performer
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              Active participation in hackathons
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              Strong foundation in DSA &amp; System Design
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              Self-taught full-stack development
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
