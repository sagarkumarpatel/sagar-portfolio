'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiCode } from 'react-icons/fi';
import { projects } from '@/app/lib/data';

const categories = ['All', 'fullstack', 'ai'];

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const filteredProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="work" aria-labelledby="work-heading" className="mt-20 space-y-6 sm:mt-24">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <h2 id="work-heading" className="font-display text-2xl text-[var(--ink)]">
            Selected work
          </h2>
          <p className="max-w-[62ch] text-base text-[var(--ink-muted)]">
            Full-stack platforms, real-time systems, and AI pipelines I&apos;ve built end to end.
          </p>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full border-[1.5px] border-[var(--line)] px-4 py-1.5 font-mono text-xs font-medium capitalize transition-all duration-150 ${
                  isActive
                    ? 'bg-[var(--accent)] text-[var(--on-accent)] shadow-[2px_2px_0_0_var(--line)]'
                    : 'bg-[var(--tile)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Projects Bento Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 xl:gap-4"
        >
          {filteredProjects.map((project, index) => {
            const isFeatured = index === 0 && filteredProjects.length >= 3;
            return (
              <article
                key={project.id}
                className={`group tile tile-interactive flex flex-col gap-5 ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Project Image Frame */}
                <div
                  className={`relative w-full overflow-hidden rounded-[var(--radius-media)] border-[1.5px] border-[var(--line)] bg-[var(--tile-sunk)] flex items-center justify-center ${
                    isFeatured ? 'h-56 sm:h-64' : 'h-48'
                  }`}
                >
                  {project.images && project.images.length > 0 ? (
                    <img
                      src={project.images[0]}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-[var(--ink-muted)]">
                      <FiCode size={40} className="text-[var(--accent)]" />
                      <span className="font-mono text-xs">{project.category.toUpperCase()}</span>
                    </div>
                  )}
                  <span className="absolute top-3 right-3 rounded-full border-[1.5px] border-[var(--line)] bg-[var(--tile)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--ink)] tabular-nums">
                    {project.year}
                  </span>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col gap-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-xl text-[var(--ink)] leading-tight group-hover:text-[var(--accent)] transition-colors">
                        {project.title}
                      </h3>
                      <span className="chip uppercase shrink-0">{project.category}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Stack Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Key Features */}
                  <ul className="space-y-1.5 text-sm text-[var(--ink-muted)]">
                    {project.features.slice(0, isFeatured ? 4 : 3).map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <span className="mt-1 font-mono text-xs text-[var(--accent)]">▸</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Action Links */}
                  <div className="mt-auto flex flex-wrap gap-2.5 border-t border-[var(--line-soft)] pt-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-brutal btn-brutal-outline py-1.5 px-3.5 text-xs font-mono"
                    >
                      <FiGithub size={14} />
                      <span>Code</span>
                    </a>
                    {project.liveUrl && project.liveUrl !== '#' && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-brutal btn-brutal-accent py-1.5 px-3.5 text-xs font-mono"
                      >
                        <FiExternalLink size={14} />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
