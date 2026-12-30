'use client';

import {
  FaAws,
  FaJava,
  FaNetworkWired,
  FaServer,
  FaMicrochip,
  FaRobot,
  FaUsers,
  FaProjectDiagram,
  FaChartBar,
  FaDatabase,
  FaBolt,
} from 'react-icons/fa';
import { FiMessageSquare } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi';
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
  SiGraphql,
  SiPrisma,
  SiJsonwebtokens,
  SiCodeblocks,
  SiLeetcode,
  SiScikitlearn,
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
  SQL: FaDatabase,
  'React.js': SiReact,
  'Next.js': SiNextdotjs,
  'Tailwind CSS': SiTailwindcss,
  Bootstrap: SiBootstrap,
  'Node.js': SiNodedotjs,
  'Express.js': SiExpress,
  'REST APIs': DiCodeBadge,
  GraphQL: SiGraphql,
  Prisma: SiPrisma,
  JWT: SiJsonwebtokens,
  'Socket.io': SiSocketdotio,
  WebRTC: SiWebrtc,
  MongoDB: SiMongodb,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  Neon: FaBolt,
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
  GeminiAPI: HiSparkles,
  GroqAPI: FaMicrochip,
  CrewAI: FaUsers,
  'Agentic AI': FaRobot,
  'Prompt Engineering': FiMessageSquare,
  'scikit-learn': SiScikitlearn,
  XGBoost: FaProjectDiagram,
  SHAP: FaChartBar,
};

const categoryMeta: { key: SkillCategory; title: string; colSpan: string; gridClass: string }[] = [
  { key: 'languages', title: 'Languages', colSpan: 'lg:col-span-6', gridClass: 'grid-cols-2 sm:grid-cols-3' },
  { key: 'frontend', title: 'Frontend', colSpan: 'lg:col-span-6', gridClass: 'grid-cols-2 sm:grid-cols-3' },
  { key: 'backend', title: 'Backend', colSpan: 'lg:col-span-6', gridClass: 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4' },
  { key: 'databases', title: 'Databases', colSpan: 'lg:col-span-6', gridClass: 'grid-cols-2 sm:grid-cols-4' },
  { key: 'tools', title: 'Cloud & DevOps Tools', colSpan: 'lg:col-span-6', gridClass: 'grid-cols-2 sm:grid-cols-3' },
  { key: 'core', title: 'Core CS', colSpan: 'lg:col-span-6', gridClass: 'grid-cols-2 sm:grid-cols-3' },
  { key: 'aiml', title: 'AI and ML', colSpan: 'lg:col-span-12', gridClass: 'grid-cols-2 sm:grid-cols-4' },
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

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 xl:gap-4">
        {categoryMeta.map(({ key, title, colSpan, gridClass }) => {
          const categorySkills = skills.filter((s) => s.category === key);
          if (categorySkills.length === 0) return null;

          return (
            <div key={key} className={`tile flex flex-col gap-5 ${colSpan}`}>
              <div className="flex items-center justify-between border-b border-[var(--line-soft)] pb-3">
                <h3 className="font-mono text-sm font-medium text-[var(--ink)]">{title}</h3>
                <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                  {categorySkills.length}
                </span>
              </div>

              <div className={`grid gap-3 ${gridClass}`}>
                {categorySkills.map((skill) => {
                  const Icon = skillIcons[skill.name] || DiCodeBadge;
                  return (
                    <div
                      key={skill.name}
                      className="group flex min-h-[104px] flex-col items-center justify-center gap-2.5 rounded-[14px] border border-[var(--line-soft)] bg-[var(--tile-sunk)] px-3 py-4 text-center transition-all duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:border-[var(--line)] hover:bg-[var(--tile)] hover:shadow-[3px_3px_0_0_var(--line)]"
                    >
                      <Icon className="text-2xl text-[var(--accent)] transition-transform duration-150 group-hover:scale-110 shrink-0" />
                      <span className="text-sm font-medium leading-snug text-[var(--ink)]">
                        {skill.name}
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
