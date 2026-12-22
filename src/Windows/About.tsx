import Image from 'next/image';
import React from 'react';

const SKILL_GROUPS = [
  {
    category: 'Languages',
    items: [
      'Python',
      'C / C++',
      'TypeScript',
      'JavaScript',
      'SQL',
      'HTML5 / CSS3',
      'Haskell',
      'Rust',
    ],
  },
  {
    category: 'AI, Agents & Robotics',
    items: [
      'AI Agents (Gemini, MCP, Zod)',
      'PyTorch',
      'Machine Learning',
      'OpenCV',
      'NVIDIA Isaac Sim',
      'Formal Methods (LTL/SPECTRL)',
      'Raspberry Pi',
      'Arduino',
    ],
  },
  {
    category: 'Web, APIs & Tooling',
    items: [
      'Next.js',
      'React',
      'FastAPI',
      'SQLite / MySQL',
      'Docker',
      'Git & GitHub Actions',
      'Vitest / Pytest',
      'CMake',
      'Linux & Bash',
    ],
  },
];

const About: React.FC = () => {
  return (
    <div className="space-y-6 text-slate-900 dark:text-[#EEF4FF]">
      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
        <div className="relative w-28 h-28 sm:w-32 sm:h-32 shrink-0 rounded-full overflow-hidden ring-[3px] ring-[#1DA4A4] dark:ring-[#FDEBA1]/80 shadow-md">
          <Image
            src="/profile.webp"
            alt="Portrait of Mario Santos"
            fill
            sizes="128px"
            className="object-cover"
          />
        </div>

        <div className="text-center sm:text-left">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-[#FDEBA1] tracking-tight">
            Mario Augusto Vieira dos Santos
          </h2>
          <p className="mt-1 text-base sm:text-lg font-medium text-[#0E7C7B] dark:text-[#9BE4E4]">
            Computer Engineering @ UnB · Software Engineering, AI/ML &amp;
            Autonomous Robotics
          </p>
          <p className="mt-2 text-sm sm:text-base text-slate-700 dark:text-[#D5E3FA] leading-relaxed">
            Computer Engineering undergraduate at the University of Brasília
            (UnB) with hands-on experience in software engineering, AI agents,
            full-stack web apps, formal verification, and autonomous robotics.
          </p>
        </div>
      </div>

      <div className="h-px bg-[#1DA4A4]/40 dark:bg-[#FDEBA1]/30" />

      {/* Education & Honors */}
      <section className="space-y-3">
        <h3 className="text-xl sm:text-2xl font-semibold text-[#0E7C7B] dark:text-[#FDEBA1]">
          Education &amp; Honors
        </h3>
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-white/65 dark:bg-[#233554]/85 border border-[#1DA4A4]/25 dark:border-[#FDEBA1]/20">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="font-semibold text-base sm:text-lg text-slate-900 dark:text-[#FDEBA1]">
                B.Sc. in Computer Engineering —{' '}
                <a
                  href="https://www.unb.br/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0D7A7A] dark:text-[#8EE8E8] underline decoration-current/50 hover:decoration-current"
                >
                  University of Brasília (UnB)
                </a>
              </h4>
              <span className="text-xs sm:text-sm font-mono text-slate-600 dark:text-[#C5D8F7]">
                Mar 2023 – Expected Dec 2028
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-700 dark:text-[#D5E3FA]">
              Coursework: Data Structures, Design &amp; Analysis of Algorithms,
              Software Engineering, Computer Architecture, Computer Networks,
              Image Processing, Probability &amp; Statistics.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white/65 dark:bg-[#233554]/85 border border-[#1DA4A4]/25 dark:border-[#FDEBA1]/20">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="font-semibold text-base sm:text-lg text-slate-900 dark:text-[#FDEBA1]">
                <a
                  href="https://www.huawei.com/minisite/seeds-for-the-future/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0D7A7A] dark:text-[#8EE8E8] underline decoration-current/50 hover:decoration-current"
                >
                  Huawei Seeds for The Future Alumni
                </a>
              </h4>
              <span className="text-xs sm:text-sm font-mono text-slate-600 dark:text-[#C5D8F7]">
                2024
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-700 dark:text-[#D5E3FA]">
              Selected among the top 50 students representing Brazil in the
              Latin America phase; earned Huawei technical certifications in
              Cloud Computing and Artificial Intelligence.
            </p>
          </div>
        </div>
      </section>

      {/* Experience & Research */}
      <section className="space-y-3">
        <h3 className="text-xl sm:text-2xl font-semibold text-[#0E7C7B] dark:text-[#FDEBA1]">
          Experience &amp; Research
        </h3>
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-white/65 dark:bg-[#233554]/85 border border-[#1DA4A4]/25 dark:border-[#FDEBA1]/20">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="font-semibold text-base sm:text-lg text-slate-900 dark:text-[#FDEBA1]">
                Software Engineering Lab (LES / CIC — UnB)
              </h4>
              <span className="text-xs sm:text-sm font-mono text-slate-600 dark:text-[#C5D8F7]">
                Aug 2026 – Present
              </span>
            </div>
            <p className="text-sm font-medium text-[#0E7C7B] dark:text-[#9BE4E4]">
              Undergraduate Researcher (PIBIC)
            </p>
            <p className="mt-1.5 text-sm text-slate-700 dark:text-[#D5E3FA] leading-relaxed">
              Developing and validating mission specifications for multi-robot
              systems in Python and C++, running high-fidelity physics
              simulations in NVIDIA Isaac Sim integrated with Linear Temporal
              Logic (LTL/SPECTRL) formal constraints and RoboMAX robustness
              benchmarks.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white/65 dark:bg-[#233554]/85 border border-[#1DA4A4]/25 dark:border-[#FDEBA1]/20">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="font-semibold text-base sm:text-lg text-slate-900 dark:text-[#FDEBA1]">
                <a
                  href="https://www.droidunb.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0D7A7A] dark:text-[#8EE8E8] underline decoration-current/50 hover:decoration-current"
                >
                  Droid — UnB Robotics Team
                </a>
              </h4>
              <span className="text-xs sm:text-sm font-mono text-slate-600 dark:text-[#C5D8F7]">
                Mar 2024 – Present
              </span>
            </div>
            <p className="text-sm font-medium text-[#0E7C7B] dark:text-[#9BE4E4]">
              Software Developer — Autonomous Robotics Division
            </p>
            <p className="mt-1.5 text-sm text-slate-700 dark:text-[#D5E3FA] leading-relaxed">
              Building embedded software, OpenCV computer vision pipelines, and
              ML models in C++ and Python on Raspberry Pi &amp; Arduino. Awarded{' '}
              <strong className="text-slate-900 dark:text-[#FDEBA1]">
                3rd place nationally (WORK category)
              </strong>{' '}
              at the Brazilian Robotics Competition (CBR 2024 – Petrobras).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white/65 dark:bg-[#233554]/85 border border-[#1DA4A4]/25 dark:border-[#FDEBA1]/20">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="font-semibold text-base sm:text-lg text-slate-900 dark:text-[#FDEBA1]">
                <a
                  href="https://www.cjr.org.br/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0D7A7A] dark:text-[#8EE8E8] underline decoration-current/50 hover:decoration-current"
                >
                  CJR — Computer Science Junior Enterprise (UnB)
                </a>
              </h4>
              <span className="text-xs sm:text-sm font-mono text-slate-600 dark:text-[#C5D8F7]">
                Mar 2023 – Mar 2024
              </span>
            </div>
            <p className="text-sm font-medium text-[#0E7C7B] dark:text-[#9BE4E4]">
              Front-End Developer &amp; Design Patterns Researcher
            </p>
            <p className="mt-1.5 text-sm text-slate-700 dark:text-[#D5E3FA] leading-relaxed">
              Built a production Next.js &amp; TypeScript web app to automate
              student-monitoring workflows for elementary school teachers, and
              proposed a software design pattern adopted by 70+ team members.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white/65 dark:bg-[#233554]/85 border border-[#1DA4A4]/25 dark:border-[#FDEBA1]/20">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="font-semibold text-base sm:text-lg text-slate-900 dark:text-[#FDEBA1]">
                Competitive Programming — UnB
              </h4>
              <span className="text-xs sm:text-sm font-mono text-slate-600 dark:text-[#C5D8F7]">
                Mar 2023 – Present
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-700 dark:text-[#D5E3FA] leading-relaxed">
              Competes in algorithmic programming contests including the
              Brazilian Olympiad in Informatics (OBI), solving graph, dynamic
              programming, and optimization challenges in C++ and Python.
            </p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="space-y-3">
        <h3 className="text-xl sm:text-2xl font-semibold text-[#0E7C7B] dark:text-[#FDEBA1]">
          Technical Skills
        </h3>
        <div className="space-y-3">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category}>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-[#9BE4E4] mb-1.5">
                {group.category}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 text-xs sm:text-sm font-medium rounded-lg bg-white/75 dark:bg-[#233554] text-slate-800 dark:text-[#EEF4FF] border border-[#1DA4A4]/30 dark:border-[#FDEBA1]/25"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Languages */}
      <section className="space-y-2">
        <h3 className="text-xl sm:text-2xl font-semibold text-[#0E7C7B] dark:text-[#FDEBA1]">
          Languages
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm sm:text-base">
          <div className="px-3.5 py-2 rounded-lg bg-white/60 dark:bg-[#233554]/80">
            <strong>Portuguese</strong> — Native
          </div>
          <div className="px-3.5 py-2 rounded-lg bg-white/60 dark:bg-[#233554]/80">
            <strong>English</strong> — Advanced / Fluent
          </div>
          <div className="px-3.5 py-2 rounded-lg bg-white/60 dark:bg-[#233554]/80">
            <strong>Mandarin Chinese</strong> — Intermediate (HSK 3)
          </div>
          <div className="px-3.5 py-2 rounded-lg bg-white/60 dark:bg-[#233554]/80">
            <strong>Spanish</strong> — Intermediate
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
