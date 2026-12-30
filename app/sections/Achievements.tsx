'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiAward, FiCode, FiExternalLink, FiCalendar, FiX, FiZoomIn } from 'react-icons/fi';
import { FaTrophy } from 'react-icons/fa';
import { achievements } from '@/app/lib/data';
import { Achievement } from '@/app/lib/types';

const typeIcons = {
  hackathon: FaTrophy,
  certification: FiAward,
  coding: FiCode,
  award: FaTrophy,
};

export default function Achievements() {
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  const achievementItems = achievements.filter((item) => item.type !== 'certification');

  useEffect(() => {
    if (!selectedAchievement) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedAchievement(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedAchievement]);

  return (
    <section
      id="achievements"
      aria-labelledby="recognition-heading"
      className="mt-20 space-y-6 sm:mt-24"
    >
      <div className="space-y-2">
        <h2 id="recognition-heading" className="font-display text-2xl text-[var(--ink)]">
          Recognition
        </h2>
        <p className="max-w-[62ch] text-base text-[var(--ink-muted)]">
          Hackathon wins, coding milestones, and awards.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 xl:gap-4">
        {achievementItems.map((achievement) => {
          const Icon = typeIcons[achievement.type];

          return (
            <article
              key={achievement.id}
              onClick={() => achievement.image && setSelectedAchievement(achievement)}
              className={`group tile tile-interactive flex flex-col gap-4 ${
                achievement.image ? 'cursor-pointer' : ''
              }`}
            >
              {/* Image Preview */}
              <div className="relative h-44 overflow-hidden rounded-[var(--radius-media)] border-[1.5px] border-[var(--line)] bg-[var(--tile-sunk)] flex items-center justify-center">
                {achievement.image ? (
                  <>
                    <img
                      src={achievement.image}
                      alt={achievement.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/70 px-3.5 py-1.5 font-mono text-xs text-white backdrop-blur-sm">
                        <FiZoomIn size={13} />
                        Preview
                      </span>
                    </div>
                  </>
                ) : (
                  <Icon className="text-[var(--accent)]" size={40} />
                )}

                <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[var(--line)] bg-[var(--accent)] px-2.5 py-1 font-mono text-[11px] font-medium capitalize text-[var(--on-accent)]">
                  <Icon size={11} />
                  {achievement.type}
                </span>
              </div>

              {/* Details */}
              <div className="flex flex-1 flex-col gap-2">
                <h3 className="font-display text-lg text-[var(--ink)] leading-snug group-hover:text-[var(--accent)] transition-colors">
                  {achievement.title}
                </h3>
                <p className="text-sm text-[var(--ink-muted)]">{achievement.description}</p>

                <div className="mt-auto flex items-center justify-between gap-2 border-t border-[var(--line-soft)] pt-3 font-mono text-xs">
                  <span className="inline-flex items-center gap-1 text-[var(--ink-muted)] tabular-nums">
                    <FiCalendar className="text-[var(--accent)]" size={12} />
                    {achievement.date}
                  </span>

                  {achievement.link && (
                    <a
                      href={achievement.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 font-medium text-[var(--accent)] hover:underline"
                    >
                      <span>View</span>
                      <FiExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {selectedAchievement && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedAchievement(null)}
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
                aria-label="Close image preview"
                onClick={() => setSelectedAchievement(null)}
                className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-[var(--line)] bg-[var(--tile)] text-[var(--ink)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors"
              >
                <FiX size={20} />
              </button>

              {selectedAchievement.image && (
                <div className="flex items-center justify-center bg-black/30">
                  <img
                    src={selectedAchievement.image}
                    alt={selectedAchievement.title}
                    className="h-auto max-h-[75vh] w-full object-contain"
                  />
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 border-t-[1.5px] border-[var(--line)] p-5">
                <div>
                  <h3 className="font-display text-xl text-[var(--ink)]">
                    {selectedAchievement.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-[var(--ink-muted)]">
                    {selectedAchievement.description} · {selectedAchievement.date}
                  </p>
                </div>

                {selectedAchievement.link && (
                  <a
                    href={selectedAchievement.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-brutal btn-brutal-accent py-1.5 px-4 text-xs font-mono"
                  >
                    <FiExternalLink size={14} />
                    <span>View Credential</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
