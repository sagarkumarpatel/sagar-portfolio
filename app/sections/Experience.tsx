'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBriefcase, FiMapPin, FiCalendar, FiCheckCircle, FiGithub, FiExternalLink, FiCode, FiAward, FiZoomIn, FiX } from 'react-icons/fi';
import { experiences } from '@/app/lib/data';
import { Experience as ExperienceType } from '@/app/lib/types';

export default function Experience() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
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
    <section id="experience" ref={ref} className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-dark-accent to-orange-500 mx-auto rounded-full" />
          <p className="text-dark-textMuted mt-4">
            Internships and professional experience
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-px h-full w-px bg-gradient-to-b from-dark-accent via-orange-500 to-yellow-500" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline Node */}
              <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-dark-accent to-orange-500 z-10">
                <div className="absolute inset-0 rounded-full bg-dark-accent animate-ping opacity-75" />
              </div>

              {/* Content */}
              <div className={`flex-1 ml-8 md:ml-0 ${
                index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
              }`}>
                <div className="group bg-dark-card border border-dark-borderGlow rounded-xl overflow-hidden shadow-lg hover:shadow-xl hover:shadow-dark-accent/10 transition-shadow">
                  {/* Project Image */}
                  <div className="relative h-48 bg-dark-bg flex items-center justify-center overflow-hidden">
                    {exp.images && exp.images.length > 0 ? (
                      <img
                        src={exp.images[0]}
                        alt={exp.project || exp.company}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      />
                    ) : (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-r from-dark-accent/10 to-orange-500/10 group-hover:scale-110 transition-transform duration-700 ease-out" />
                        <FiCode className="text-dark-textMuted text-7xl group-hover:text-dark-accent/50 transition-colors duration-300 z-10" />
                      </>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex flex-wrap justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-dark-textMain">{exp.title}</h3>
                        <p className="text-dark-accent font-medium">
                          {exp.company}
                          {exp.project && (
                            <span className="text-dark-textMuted font-normal"> · {exp.project}</span>
                          )}
                        </p>
                      </div>
                      <div className="text-sm text-dark-textMuted">
                        {exp.current ? 'Present' : exp.endDate}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-dark-textMuted">
                      <div className="flex items-center gap-1">
                        <FiMapPin className="text-dark-accent" />
                        <span>{exp.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FiCalendar className="text-dark-accent" />
                        <span>{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                      </div>
                    </div>

                    <ul className="space-y-2 mb-4">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-dark-textMuted">
                          <FiCheckCircle className="text-orange-500 mt-1 flex-shrink-0" />
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.techStack.map(tech => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs rounded-full bg-dark-bg border border-dark-borderGlow text-dark-textMuted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {(exp.githubUrl || exp.liveUrl) && (
                      <div className="mt-4 pt-3 border-t border-dark-borderGlow flex flex-wrap gap-4">
                        {exp.githubUrl && (
                          <a
                            href={exp.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-medium text-dark-accent hover:underline"
                          >
                            <FiGithub />
                            <span>Code: GitHub</span>
                          </a>
                        )}
                        {exp.liveUrl && (
                          <a
                            href={exp.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-medium text-dark-accent hover:underline"
                          >
                            <FiExternalLink />
                            <span>Live Link</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right side: Internship Certificate or spacer */}
              {exp.certificateImage ? (
                <div className={`flex-1 ml-8 md:ml-0 flex items-start ${
                  index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'
                }`}>
                  <div
                    onClick={() => setSelectedCertificate(exp)}
                    className="group w-full cursor-pointer bg-dark-card border border-dark-borderGlow rounded-xl overflow-hidden shadow-lg hover:shadow-xl hover:shadow-dark-accent/10 hover:border-dark-accent/50 transition-all"
                  >
                    <div className="px-5 py-3.5 border-b border-dark-borderGlow flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="p-1.5 rounded-lg bg-gradient-to-r from-dark-accent to-orange-500 text-white">
                          <FiAward className="text-sm" />
                        </span>
                        <span className="text-sm font-semibold text-dark-textMain">
                          Internship Certificate
                        </span>
                      </div>
                      <span className="text-xs text-dark-accent font-medium">
                        Click to preview
                      </span>
                    </div>

                    <div className="relative bg-dark-bg overflow-hidden">
                      <img
                        src={exp.certificateImage}
                        alt={exp.certificateTitle || `${exp.company} Internship Certificate`}
                        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 backdrop-blur-sm text-white text-sm font-medium">
                          <FiZoomIn />
                          Preview Certificate
                        </span>
                      </div>
                    </div>

                    {(exp.certificateTitle || exp.certificateIssuer) && (
                      <div className="p-4">
                        {exp.certificateTitle && (
                          <h4 className="font-semibold text-sm text-dark-textMain mb-1">
                            {exp.certificateTitle}
                          </h4>
                        )}
                        {exp.certificateIssuer && (
                          <p className="text-xs text-dark-textMuted">
                            Issued by {exp.certificateIssuer}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex-1 hidden md:block" />
              )}
            </motion.div>
          ))}

          {/* If no experience, show placeholder */}
          {experiences.length === 0 && (
            <div className="text-center py-12 text-dark-textMuted">
              <FiBriefcase className="text-4xl mx-auto mb-4 opacity-50" />
              <p>No experience entries yet. Check back soon!</p>
            </div>
          )}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {selectedCertificate && selectedCertificate.certificateImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCertificate(null)}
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
                aria-label="Close certificate preview"
                onClick={() => setSelectedCertificate(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/60 rounded-full hover:bg-black/80 transition text-white"
              >
                <FiX size={22} />
              </button>

              <div className="bg-black/40 flex items-center justify-center">
                <img
                  src={selectedCertificate.certificateImage}
                  alt={selectedCertificate.certificateTitle || `${selectedCertificate.company} Internship Certificate`}
                  className="w-full h-auto max-h-[75vh] object-contain"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-dark-textMain mb-1">
                  {selectedCertificate.certificateTitle || 'Internship Certificate'}
                </h3>
                <p className="text-sm text-dark-textMuted">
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