import React from 'react';
import GitHubProjects from '../components/GitHubProjects';

const Work: React.FC = () => {
  return (
    <div className="space-y-5 text-slate-900 dark:text-[#EEF4FF]">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#FDEBA1]">
          Projects &amp; Code
        </h2>
        <p className="mt-1 text-sm sm:text-base text-slate-700 dark:text-[#D5E3FA]">
          Selected engineering projects across full-stack web, AI agents, formal
          verification, autonomous robotics, and systems programming.
        </p>
      </div>

      <div className="h-px bg-[#1DA4A4]/40 dark:bg-[#FDEBA1]/30" />

      <GitHubProjects />
    </div>
  );
};

export default Work;
