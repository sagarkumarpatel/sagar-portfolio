'use client';

import { FiGithub, FiLinkedin, FiMail, FiInstagram } from 'react-icons/fi';
import { personalInfo } from '@/app/lib/data';

export default function FloatingSocial() {
  const socials = [
    { icon: FiGithub, href: personalInfo.github, label: 'GitHub' },
    { icon: FiLinkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
    { icon: FiMail, href: `mailto:${personalInfo.email}`, label: 'Email' },
    { icon: FiInstagram, href: personalInfo.instagram, label: 'Instagram' },
  ];

  return (
    <div className="fixed left-4 bottom-6 z-40 hidden xl:flex flex-col gap-2">
      {socials.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target={social.href.startsWith('mailto:') ? undefined : '_blank'}
          rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
          aria-label={social.label}
          title={social.label}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-[var(--line)] bg-[var(--tile)] text-[var(--ink)] transition-all duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] hover:shadow-[2px_2px_0_0_var(--line)]"
        >
          <social.icon size={16} />
        </a>
      ))}
    </div>
  );
}
