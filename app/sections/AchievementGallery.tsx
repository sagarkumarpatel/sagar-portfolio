'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiZoomIn, FiDownload, FiExternalLink, FiCalendar, FiAward } from 'react-icons/fi';
import { achievements } from '@/app/lib/data';
import { Achievement } from '@/app/lib/types';

export default function AchievementGallery() {
  const [selectedImage, setSelectedImage] = useState<Achievement | null>(null);

  const certificationItems = achievements.filter(
    (achievement) => achievement.type === 'certification'
  );

  useEffect(() => {
    if (!selectedImage) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage]);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="mt-16 space-y-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div className="space-y-1">
          <h3 id="certifications-heading" className="font-mono text-sm font-medium text-[var(--ink)]">
            Certifications ({certificationItems.length})
          </h3>
          <p className="text-sm text-[var(--ink-muted)]">
            Verified cloud, AI, and computer science credentials.
          </p>
        </div>
      </div>

      {certificationItems.length === 0 ? (
        <div className="tile py-12 text-center font-mono text-sm text-[var(--ink-muted)]">
          Certification details coming soon!
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:gap-4">
          {certificationItems.map((cert) => (
            <article
              key={cert.id}
              onClick={() => setSelectedImage(cert)}
              className="group tile tile-interactive flex cursor-pointer flex-col gap-4"
            >
              <div className="relative h-44 overflow-hidden rounded-[var(--radius-media)] border-[1.5px] border-[var(--line)] bg-[var(--tile-sunk)] flex items-center justify-center">
                {cert.image ? (
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                ) : (
                  <FiAward className="text-[var(--accent)]" size={40} />
                )}

                <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/45 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/70 text-white">
                    <FiZoomIn size={16} />
                  </span>
                  {cert.certificate && (
                    <a
                      href={cert.certificate}
                      download
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Download ${cert.title} certificate`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/70 text-white hover:bg-[var(--accent)] hover:text-[var(--on-accent)]"
                    >
                      <FiDownload size={16} />
                    </a>
                  )}
                  {cert.link && (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Verify ${cert.title}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/70 text-white hover:bg-[var(--accent)] hover:text-[var(--on-accent)]"
                    >
                      <FiExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--ink-muted)]">
                  <span className="chip uppercase">cert</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <FiCalendar size={11} className="text-[var(--accent)]" />
                    {cert.date}
                  </span>
                </div>
                <h4 className="font-display text-lg text-[var(--ink)] leading-snug group-hover:text-[var(--accent)] transition-colors">
                  {cert.title}
                </h4>
                <p className="text-xs text-[var(--ink-muted)]">{cert.description}</p>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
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
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-[var(--line)] bg-[var(--tile)] text-[var(--ink)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors"
              >
                <FiX size={20} />
              </button>

              {selectedImage.image && (
                <div className="flex items-center justify-center bg-black/30">
                  <img
                    src={selectedImage.image}
                    alt={selectedImage.title}
                    className="h-auto max-h-[70vh] w-full object-contain"
                  />
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 border-t-[1.5px] border-[var(--line)] p-5">
                <div>
                  <h3 className="font-display text-xl text-[var(--ink)]">{selectedImage.title}</h3>
                  <p className="mt-0.5 font-mono text-xs text-[var(--ink-muted)]">
                    {selectedImage.description} · {selectedImage.date}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {selectedImage.certificate && (
                    <a
                      href={selectedImage.certificate}
                      download
                      className="btn-brutal btn-brutal-accent py-1.5 px-4 text-xs font-mono"
                    >
                      <FiDownload size={14} />
                      <span>Download PDF</span>
                    </a>
                  )}
                  {selectedImage.link && (
                    <a
                      href={selectedImage.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-brutal btn-brutal-outline py-1.5 px-4 text-xs font-mono"
                    >
                      <FiExternalLink size={14} />
                      <span>Verify</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
