'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiBriefcase,
  FiMapPin,
  FiCalendar,
  FiCheckCircle,
  FiGithub,
  FiExternalLink,
  FiCode,
  FiAward,
  FiZoomIn,
  FiX,
} from 'react-icons/fi';
import { experiences } from '@/app/lib/data';
import { Experience as ExperienceType } from '@/app/lib/types';

export default function Experience() {
  const [selectedCertificate, setSelectedCertificate] = useState<ExperienceType | null>(null);

  useEffect(() => {
    if (!selectedCertificate) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCertificate(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCertificate]);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mt-20 space-y-6 sm:mt-24"
    >
      <div className="space-y-2">
        <h2 id="experience-heading" className="font-display text-2xl text-[var(--ink)]">
          Experience and leadership
        </h2>
        <p className="max-w-[62ch] text-base text-[var(--ink-muted)]">
          Internships, shipped production work, and verified credentials.
        </p>
      </div>

      <div className="space-y-4">
        {experiences.map((exp) => (
          <div key={exp.id} className="grid grid-cols-1 gap-3 lg:grid-cols-12 xl:gap-4">
            {/* Experience Card */}
            <article
              className={`tile tile-interactive flex flex-col gap-5 ${
                exp.certificateImage ? 'lg:col-span-7' : 'lg:col-span-12'
              }`}
            >
              {exp.images && exp.images.length > 0 ? (
                <div className="relative h-52 w-full overflow-hidden rounded-[var(--radius-media)] border-[1.5px] border-[var(--line)] bg-[var(--tile-sunk)]">
                  <img
                    src={exp.images[0]}
                    alt={exp.project || exp.company}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-105"
                  />
                </div>
              ) : (
                <div className="relative flex h-40 w-full items-center justify-center rounded-[var(--radius-media)] border-[1.5px] border-[var(--line)] bg-[var(--tile-sunk)]">
                  <FiCode className="text-[var(--accent)]" size={44} />
                </div>
              )}

              <div className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl text-[var(--ink)] leading-tight">
                      {exp.title}
                    </h3>
                    <p className="mt-1 font-mono text-sm font-medium text-[var(--accent)]">
                      {exp.company}
                      {exp.project && (
                        <span className="font-normal text-[var(--ink-muted)]">
                          {' '}· {exp.project}
                        </span>
                      )}
                    </p>
                  </div>
                  <span className="chip tabular-nums">
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>

                <div className="flex flex-wrap gap-4 font-mono text-xs text-[var(--ink-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <FiMapPin className="text-[var(--accent)]" size={13} />
                    {exp.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FiCalendar className="text-[var(--accent)]" size={13} />
                    {exp.current ? 'Current role' : 'Completed'}
                  </span>
                </div>

                <ul className="space-y-2 text-sm text-[var(--ink-muted)]">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <FiCheckCircle className="mt-0.5 shrink-0 text-[var(--accent)]" size={15} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5">
                  {exp.techStack.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>

                {(exp.githubUrl || exp.liveUrl) && (
                  <div className="flex flex-wrap gap-2.5 border-t border-[var(--line-soft)] pt-4">
                    {exp.githubUrl && (
                      <a
                        href={exp.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-brutal btn-brutal-outline py-1.5 px-3.5 text-xs font-mono"
                      >
                        <FiGithub size={14} />
                        <span>Code</span>
                      </a>
                    )}
                    {exp.liveUrl && (
                      <a
                        href={exp.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-brutal btn-brutal-accent py-1.5 px-3.5 text-xs font-mono"
                      >
                        <FiExternalLink size={14} />
                        <span>Live Link</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>

            {/* Internship Certificate Preview Card */}
            {exp.certificateImage && (
              <div
                onClick={() => setSelectedCertificate(exp)}
                className="group tile tile-interactive flex cursor-pointer flex-col justify-between gap-4 lg:col-span-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono text-xs font-medium text-[var(--ink)]">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border-[1.5px] border-[var(--line)] bg-[var(--accent)] text-[var(--on-accent)]">
                      <FiAward size={14} />
                    </span>
                    <span>Internship Certificate</span>
                  </div>
                  <span className="font-mono text-xs text-[var(--accent)]">Preview →</span>
                </div>

                <div className="relative flex-1 min-h-[220px] overflow-hidden rounded-[var(--radius-media)] border-[1.5px] border-[var(--line)] bg-[var(--tile-sunk)]">
                  <img
                    src={exp.certificateImage}
                    alt={exp.certificateTitle || `${exp.company} Internship Certificate`}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/70 px-4 py-2 font-mono text-xs font-medium text-white backdrop-blur-sm">
                      <FiZoomIn size={14} />
                      Click to enlarge
                    </span>
                  </div>
                </div>

                {(exp.certificateTitle || exp.certificateIssuer) && (
                  <div className="border-t border-[var(--line-soft)] pt-3">
                    {exp.certificateTitle && (
                      <h4 className="text-sm font-medium text-[var(--ink)]">
                        {exp.certificateTitle}
                      </h4>
                    )}
                    {exp.certificateIssuer && (
                      <p className="mt-0.5 font-mono text-xs text-[var(--ink-muted)]">
                        Issued by {exp.certificateIssuer}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}

        {experiences.length === 0 && (
          <div className="tile py-12 text-center text-[var(--ink-muted)]">
            <FiBriefcase className="mx-auto mb-3 opacity-50" size={32} />
            <p className="font-mono text-sm">No experience entries yet. Check back soon!</p>
          </div>
        )}
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {selectedCertificate && selectedCertificate.certificateImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCertificate(null)}
            className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-[var(--radius-standard)] border-[1.5px] border-[var(--line)] bg-[var(--tile)] shadow-[6px_6px_0_0_var(--line)]"
            >
              <button
                type="button"
                aria-label="Close certificate preview"
                onClick={() => setSelectedCertificate(null)}
                className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-[var(--line)] bg-[var(--tile)] text-[var(--ink)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors"
              >
                <FiX size={20} />
              </button>

              <div className="flex items-center justify-center bg-black/30">
                <img
                  src={selectedCertificate.certificateImage}
                  alt={
                    selectedCertificate.certificateTitle ||
                    `${selectedCertificate.company} Internship Certificate`
                  }
                  className="h-auto max-h-[75vh] w-full object-contain"
                />
              </div>

              <div className="border-t-[1.5px] border-[var(--line)] p-5">
                <h3 className="font-display text-lg text-[var(--ink)]">
                  {selectedCertificate.certificateTitle || 'Internship Certificate'}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-[var(--ink-muted)]">
                  {selectedCertificate.certificateIssuer
                    ? `${selectedCertificate.certificateIssuer} · `
                    : ''}
                  {selectedCertificate.title} ({selectedCertificate.company})
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
