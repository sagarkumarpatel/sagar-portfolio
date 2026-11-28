'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBriefcase, FiMapPin, FiCalendar, FiCheckCircle, FiGithub, FiExternalLink, FiCode } from 'react-icons/fi';
import { experiences } from '@/app/lib/data';

export default function Experience() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="experience" ref={ref} className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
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

              {/* Empty spacer for layout */}
              <div className="flex-1 hidden md:block" />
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
    </section>
  );
}