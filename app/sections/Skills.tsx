'use client';

import {
  FaAws,
  FaJava,
  FaNetworkWired,
  FaServer,
  FaMicrochip,
} from 'react-icons/fa';
import {
  SiCplusplus,
  SiJavascript,
  SiPython,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiGit,
  SiDocker,
  SiPostman,
  SiGithubactions,
  SiSocketdotio,
  SiWebrtc,
  SiCodeblocks,
  SiLeetcode,
} from 'react-icons/si';
import { DiCodeBadge } from 'react-icons/di';
import { skills } from '@/app/lib/data';
import { SkillCategory } from '@/app/lib/types';

const skillIcons: Record<string, any> = {
  'C/C++': SiCplusplus,
  Java: FaJava,
  JavaScript: SiJavascript,
  Python: SiPython,
  TypeScript: SiTypescript,
  'React.js': SiReact,
  'Next.js': SiNextdotjs,
  'Tailwind CSS': SiTailwindcss,
  Bootstrap: SiBootstrap,
  EJS: SiReact,
  'Node.js': SiNodedotjs,
  'Express.js': SiExpress,
  'REST APIs': DiCodeBadge,
  'Socket.io': SiSocketdotio,
  WebRTC: SiWebrtc,
  MongoDB: SiMongodb,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  'Git/GitHub': SiGit,
  Docker: SiDocker,
  'GitHub Actions': SiGithubactions,
  AWS: FaAws,
  Postman: SiPostman,
  OOP: SiCodeblocks,
  DBMS: FaServer,
  OS: FaMicrochip,
  'Computer Networks': FaNetworkWired,
  'Data Structures & Algorithms': SiLeetcode,
};

const categoryMeta: { key: SkillCategory; title: string; colSpan: string }[] = [
  { key: 'languages', title: 'Languages', colSpan: 'lg:col-span-4' },
  { key: 'frontend', title: 'Frontend', colSpan: 'lg:col-span-4' },
  { key: 'backend', title: 'Backend', colSpan: 'lg:col-span-4' },
  { key: 'databases', title: 'Databases', colSpan: 'lg:col-span-4' },
  { key: 'tools', title: 'Cloud & DevOps Tools', colSpan: 'lg:col-span-4' },
  { key: 'core', title: 'Core CS', colSpan: 'lg:col-span-4' },
];

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="mt-20 space-y-6 sm:mt-24">
      <div className="space-y-2">
        <h2 id="skills-heading" className="font-display text-2xl text-[var(--ink)]">
          Skills
        </h2>
        <p className="max-w-[62ch] text-base text-[var(--ink-muted)]">
          Languages, frameworks, databases, and computer science fundamentals I work with daily.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-12 xl:gap-4">
        {categoryMeta.map(({ key, title, colSpan }) => {
          const categorySkills = skills.filter((s) => s.category === key);
          if (categorySkills.length === 0) return null;

          return (
            <div key={key} className={`tile flex flex-col gap-4 ${colSpan}`}>
              <div className="flex items-center justify-between border-b border-[var(--line-soft)] pb-3">
                <h3 className="font-mono text-sm font-medium text-[var(--ink)]">{title}</h3>
                <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                  {categorySkills.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {categorySkills.map((skill) => {
                  const Icon = skillIcons[skill.name] || DiCodeBadge;
                  return (
                    <div
                      key={skill.name}
                      title={`${skill.name} — ${skill.level}% proficiency`}
                      className="group relative inline-flex items-center gap-2 rounded-full border-[1.5px] border-[var(--line)] bg-[var(--tile-sunk)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] transition-all duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:bg-[var(--tile)] hover:shadow-[2px_2px_0_0_var(--line)]"
                    >
                      <Icon className="text-sm text-[var(--accent)] shrink-0" />
                      <span>{skill.name}</span>
                      <span className="font-mono text-[10px] text-[var(--ink-muted)] tabular-nums">
                        {skill.level}%
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
