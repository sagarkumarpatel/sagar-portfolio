'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiArrowUpRight } from 'react-icons/fi';
import { personalInfo } from '@/app/lib/data';

const navItems = [
  { name: 'Work', href: '#work' },
  { name: 'GitHub', href: '#github' },
  { name: 'Problem solving', href: '#problem-solving' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'About', href: '#about' },
  { name: 'Education', href: '#education' },
  { name: 'Recognition', href: '#achievements' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.getElementById(href.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[1000] bg-black/40 backdrop-blur-xs md:hidden"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed top-0 right-0 bottom-0 z-[1001] w-72 max-w-[85vw] border-l-[1.5px] border-[var(--line)] bg-[var(--tile)] p-6 md:hidden flex flex-col"
          >
            <div className="flex items-center justify-between border-b border-[var(--line-soft)] pb-4 mb-4">
              <span className="font-mono text-sm font-medium text-[var(--ink)]">
                Navigation
              </span>
              <button
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-[var(--line)] bg-[var(--tile-sunk)] text-[var(--ink)]"
              >
                <FiX size={18} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--ink-muted)] hover:bg-[var(--tile-sunk)] hover:text-[var(--ink)] transition-colors"
                >
                  <span>{item.name}</span>
                  <span className="font-mono text-xs text-[var(--accent)]">→</span>
                </a>
              ))}
            </nav>

            <div className="pt-4 border-t border-[var(--line-soft)]">
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brutal btn-brutal-accent w-full"
              >
                <span>Resume</span>
                <FiArrowUpRight size={15} />
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
