'use client';

import Hero from '@/app/sections/Hero';
import Projects from '@/app/sections/Projects';
import GitHubActivity from '@/app/sections/GitHubActivity';
import ProblemSolving from '@/app/sections/ProblemSolving';
import Experience from '@/app/sections/Experience';
import Skills from '@/app/sections/Skills';
import About from '@/app/sections/About';
import Education from '@/app/sections/Education';
import Achievements from '@/app/sections/Achievements';
import AchievementGallery from '@/app/sections/AchievementGallery';
import Contact from '@/app/sections/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <GitHubActivity />
      <ProblemSolving />
      <Experience />
      <Skills />
      <About />
      <Education />
      <Achievements />
      <AchievementGallery />
      <Contact />
    </>
  );
}
