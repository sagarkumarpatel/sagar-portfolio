'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiMenu, FiX, FiArrowUpRight } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';
import MobileNav from './MobileNav';
import { personalInfo } from '@/app/lib/data';

const navItems = [
  { name: 'Work', href: '#work' },
  { name: 'Problem solving', href: '#problem-solving' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'About', href: '#about' },
  { name: 'Recognition', href: '#achievements' },
  { name: 'Contact', href: '#contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 140;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            return;
          }
        }
      }
      if (window.scrollY < 200) setActiveSection('');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.getElementById(href.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setIsMobileMenuOpen(false);
      }
    }
  };

  return (
    <>
      <header className="sticky top-0 z-[999] w-full">
        <nav
          aria-label="Primary navigation"
          className={`flex h-14 items-center justify-between gap-2 bg-[var(--tile)] border-b-[1.5px] border-[var(--line)] px-4 lg:gap-4 lg:px-6 transition-shadow duration-200 ${
            isScrolled ? 'shadow-[0_4px_0_0_var(--line-soft)]' : ''
          }`}
        >
          {/* Left: Monospace Wordmark */}
          <Link
            href="/"
            aria-label={personalInfo.name}
            className="shrink-0 font-mono text-sm font-medium text-[var(--ink)] flex items-center gap-2 hover:text-[var(--accent)] transition-colors"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border-[1.5px] border-[var(--line)] bg-[var(--accent)] text-[var(--on-accent)] font-mono text-xs font-semibold">
              SP
            </span>
            <span className="hidden sm:inline">{personalInfo.name}</span>
          </Link>

          {/* Center: Clean Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-0.5 lg:gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`relative inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full px-2.5 lg:px-3 text-sm transition-colors duration-150 ${
                      isActive
                        ? 'text-[var(--ink)] font-medium bg-[var(--tile-sunk)] border border-[var(--line-soft)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {item.name}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right: Resume + Theme Toggle + Mobile Menu */}
          <div className="flex items-center gap-2">
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 rounded-full border-[1.5px] border-[var(--line)] bg-[var(--accent)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--on-accent)] transition-transform duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[2px_2px_0_0_var(--line)]"
            >
              <span>Resume</span>
              <FiArrowUpRight size={13} />
            </a>

            <ThemeToggle />

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-[var(--line)] bg-[var(--tile-sunk)] text-[var(--ink)]"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
            </motion.button>
          </div>
        </nav>
      </header>

      <MobileNav isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </>
  );
}
