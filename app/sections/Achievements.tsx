// src/components/sections/Achievements.tsx

'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiAward, FiCode, FiExternalLink, FiCalendar, FiX, FiZoomIn } from 'react-icons/fi';
import { achievements, codingStats } from '@/app/lib/data';
import { Achievement } from '@/app/lib/types';
import { FaTrophy } from 'react-icons/fa';
const typeIcons = {
  hackathon: FaTrophy,
  certification: FiAward,
  coding: FiCode,
  award: FaTrophy,
};

const typeColors = {
  hackathon: 'from-dark-accent to-orange-500',
  certification: 'from-orange-500 to-yellow-500',
  coding: 'from-yellow-500 to-green-500',
  award: 'from-dark-accent to-yellow-500',
};

export default function Achievements() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const [hoveredId, setHoveredId] = useState<string | null>(null);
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
    <section ref={ref} id="achievements" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Achievements</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-dark-accent to-orange-500 mx-auto rounded-full" />
          <p className="text-dark-textMuted mt-4">
            Hackathon wins, coding milestones, and recognitions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievementItems.map((achievement, index) => {
            const Icon = typeIcons[achievement.type];
            const colors = typeColors[achievement.type];

            return (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                onHoverStart={() => setHoveredId(achievement.id)}
                onHoverEnd={() => setHoveredId(null)}
                onClick={() => achievement.image && setSelectedAchievement(achievement)}
                className={`relative group ${achievement.image ? 'cursor-pointer' : ''}`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-dark-accent to-orange-500 rounded-2xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                <div className="relative h-full flex flex-col bg-dark-card border border-dark-borderGlow rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:shadow-dark-accent/10 transition-all">
                  {/* Image Section */}
                  <div className="relative h-48 bg-dark-bg overflow-hidden flex items-center justify-center">
                    {achievement.image ? (
                      <>
                        <img
                          src={achievement.image}
                          alt={achievement.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 backdrop-blur-sm text-white text-sm font-medium">
                            <FiZoomIn className="text-base" />
                            Preview
                          </span>
                        </div>
                      </>
                    ) : (
                      <div className={`w-full h-full flex items-center justify-center bg-gradient-to-r ${colors} opacity-90`}>
                        <Icon className="text-white text-5xl" />
                      </div>
                    )}

                    {/* Type Badge */}
                    <div className={`absolute top-3 left-3 p-2.5 rounded-xl bg-gradient-to-r ${colors} shadow-md`}>
                      <Icon className="text-white text-lg" />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    {/* Title */}
                    <h3 className="text-lg font-bold mb-2 text-dark-textMain group-hover:text-dark-accent transition-colors">
                      {achievement.title}
                    </h3>

                    {/* Description */}
                    <p className="text-dark-textMuted text-sm mb-4">
                      {achievement.description}
                    </p>

                    {/* Date & Link */}
                    <div className="mt-auto flex items-center justify-between gap-2 pt-3 border-t border-dark-borderGlow">
                      <div className="flex items-center gap-2 text-xs text-dark-textMuted">
                        <FiCalendar className="text-dark-accent" />
                        <span>{achievement.date}</span>
                      </div>

                      {achievement.link && (
                        <a
                          href={achievement.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className={`inline-flex items-center gap-1.5 text-xs font-medium text-dark-accent hover:text-orange-500 transition-colors ${
                            hoveredId === achievement.id ? 'opacity-100' : 'opacity-80'
                          }`}
                        >
                          <FiExternalLink />
                          View Profile
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Coding Stats Summary - Now using dynamic codingStats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 bg-gradient-to-r from-dark-accent to-orange-500 rounded-2xl p-8 text-white shadow-lg"
        >
          <h3 className="text-2xl font-bold mb-4 text-center">Coding Journey Stats</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">{codingStats.leetcodeRating}</div>
              <div className="text-sm opacity-90">LeetCode Rating</div>
              <div className="text-xs opacity-75">{codingStats.leetcodeRank} Globally</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">{codingStats.leetcodeProblems}+</div>
              <div className="text-sm opacity-90">Problems Solved</div>
              <div className="text-xs opacity-75">Across LeetCode</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">{codingStats.skillrackProblems}+</div>
              <div className="text-sm opacity-90">SkillRack Problems</div>
              <div className="text-xs opacity-75">Global Rank #{codingStats.skillrackRank}</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Image Preview Modal */}
      <AnimatePresence>
        {selectedAchievement && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedAchievement(null)}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-dark-card border border-dark-borderGlow rounded-2xl overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close image preview"
                onClick={() => setSelectedAchievement(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/60 rounded-full hover:bg-black/80 transition text-white"
              >
                <FiX size={22} />
              </button>

              {selectedAchievement.image && (
                <div className="bg-black/40 flex items-center justify-center">
                  <img
                    src={selectedAchievement.image}
                    alt={selectedAchievement.title}
                    className="w-full h-auto max-h-[75vh] object-contain"
                  />
                </div>
              )}

              <div className="p-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-dark-textMain mb-1">
                    {selectedAchievement.title}
                  </h3>
                  <p className="text-sm text-dark-textMuted">
                    {selectedAchievement.description} · {selectedAchievement.date}
                  </p>
                </div>

                {selectedAchievement.link && (
                  <a
                    href={selectedAchievement.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-dark-accent to-orange-500 text-white text-sm font-medium hover:shadow-lg transition"
                  >
                    <FiExternalLink />
                    View Credential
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