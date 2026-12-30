'use client';

import { FiArrowUp } from 'react-icons/fi';
import { personalInfo, codingStats } from '@/app/lib/data';

const footerLinks = [
  { name: 'Work', href: '#work' },
  { name: 'Problem solving', href: '#problem-solving' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
  { name: 'Resume', href: personalInfo.resumeUrl, external: true },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleHashClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.getElementById(href.substring(1));
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="mt-20 border-t-[1.5px] border-[var(--line)] bg-[var(--bg)]">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)] py-10">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="text-sm font-medium text-[var(--ink)]">
              © {currentYear} {personalInfo.name}
            </p>
            <p className="font-mono text-xs text-[var(--ink-muted)]">
              {codingStats.leetcodeProblems}+ LeetCode · {codingStats.skillrackProblems}+ SkillRack · {codingStats.projectsCompleted}+ Projects · {codingStats.hackathonWins} Hackathon Wins
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                onClick={link.external ? undefined : (e) => handleHashClick(e, link.href)}
                className="inline-flex min-h-[36px] items-center text-sm text-[var(--ink-muted)] underline decoration-transparent underline-offset-4 transition-colors hover:text-[var(--ink)] hover:decoration-[var(--accent)]"
              >
                {link.name}
              </a>
            ))}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-[var(--line)] bg-[var(--tile)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--ink)] transition-transform duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[2px_2px_0_0_var(--line)]"
              aria-label="Back to top"
            >
              <FiArrowUp size={13} />
              <span>Top</span>
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
