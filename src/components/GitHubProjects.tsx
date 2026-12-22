'use client';

import { useEffect, useMemo, useState } from 'react';

interface FeaturedProject {
  name: string;
  subtitle: string;
  description: string;
  repoUrl: string;
  liveUrl?: string;
  tags: string[];
  highlight?: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  language: string | null;
  fork: boolean;
  updated_at: string;
}

const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    name: 'HSK Mentor AI',
    subtitle: 'Full-Stack HSK 3.0 Mandarin Coach & Brazil Exam Radar',
    description:
      'Next.js App Router platform serving 11,470 HSK 3.0/2.0 entries with deterministic daily rotations, a Zod-validated AI Exam Teacher (free-tier Gemini + $0 corpus fallback), live 2027 HSK exam radar for Brazil’s 14 Confucius Institutes, and Vitest CI.',
    repoUrl: 'https://github.com/mariosantos-05/hsk-mentor-ai',
    liveUrl: 'https://hsk-mentor-ai.vercel.app/',
    tags: ['Next.js', 'TypeScript', 'Zod', 'Gemini API', 'Vitest'],
    highlight: 'Live App',
  },
  {
    name: 'SpecGuard MCP',
    subtitle: 'Model Context Protocol Temporal Specification Verifier',
    description:
      'MCP 2.x server and FastAPI audit console performing deterministic LTL/SPECTRL robustness verification with quantitative margins, SHA-256 SQLite audit logs, AI diagnostics with deterministic fallback, Docker, and GitHub Actions CI.',
    repoUrl: 'https://github.com/mariosantos-05/specguard-mcp',
    tags: ['Python', 'FastMCP', 'FastAPI', 'SQLite', 'Docker'],
    highlight: 'AI & Formal Methods',
  },
  {
    name: 'Jabu — CBR WORK 2024',
    subtitle: 'Autonomous Industrial Robot (Team Droid UnB)',
    description:
      'Embedded control and computer vision stack for an autonomous industrial robot running C++/PlatformIO on Arduino Mega 2560 and Python/OpenCV/AprilTag on Raspberry Pi.',
    repoUrl: 'https://github.com/mariosantos-05/CBR-Work-2024',
    tags: ['C++', 'Python', 'OpenCV', 'PlatformIO', 'Raspberry Pi'],
    highlight: '3rd Place National',
  },
  {
    name: 'JVM Bytecode Interpreter',
    subtitle: 'C++11 Bytecode Viewer, Disassembler & Virtual Machine',
    description:
      'Full C++11 JVM .class file reader, disassembler, and execution engine implementing 201 of 202 valid JVM opcodes with CMake, CTest integration suites, and Doxygen documentation.',
    repoUrl: 'https://github.com/mariosantos-05/leitor-exibidor-bytecode',
    tags: ['C++11', 'JVM', 'CMake', 'CTest'],
  },
  {
    name: 'Async P2P Distributed Chat',
    subtitle: 'Decentralized TCP Messaging Client in Python asyncio',
    description:
      'Asynchronous P2P chat client featuring Rendezvous peer discovery, persistent TCP sessions, PING/PONG keepalive, automatic reconnection, interactive CLI, and automated tests.',
    repoUrl: 'https://github.com/mariosantos-05/Redes_Computadores',
    tags: ['Python', 'asyncio', 'TCP/IP', 'Distributed Systems'],
  },
  {
    name: '3D Graphics Engine',
    subtitle: 'Real-Time OpenGL Renderer from Scratch',
    description:
      'Custom 3D rendering engine written in C/C++ with OpenGL, SDL2, GLSL shaders, camera controls, and CMake build pipeline.',
    repoUrl: 'https://github.com/mariosantos-05/3D_Engine',
    tags: ['C++', 'OpenGL', 'SDL2', 'GLSL', 'CMake'],
  },
];

const EXCLUDED_REPOS = new Set(['mariosantos-05']);

export default function GitHubProjects() {
  const [activeTab, setActiveTab] = useState<'featured' | 'github'>('featured');
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasFetched, setHasFetched] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (activeTab !== 'github' || hasFetched) return;

    let cancelled = false;
    const fetchRepos = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          'https://api.github.com/users/mariosantos-05/repos?sort=updated&per_page=30'
        );
        if (!res.ok) {
          throw new Error(`GitHub API responded with status ${res.status}`);
        }
        const data: unknown = await res.json();
        if (!Array.isArray(data)) {
          throw new Error('Unexpected response format from GitHub API');
        }
        if (!cancelled) {
          const cleaned = (data as GitHubRepo[]).filter(
            (repo) => !repo.fork && !EXCLUDED_REPOS.has(repo.name)
          );
          setRepos(cleaned);
          setHasFetched(true);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Could not reach GitHub right now.'
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchRepos();
    return () => {
      cancelled = true;
    };
  }, [activeTab, hasFetched]);

  const filteredRepos = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return repos;
    return repos.filter(
      (repo) =>
        repo.name.toLowerCase().includes(q) ||
        (repo.description ?? '').toLowerCase().includes(q) ||
        (repo.language ?? '').toLowerCase().includes(q)
    );
  }, [repos, search]);

  return (
    <div className="space-y-5">
      {/* Tab switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Project views"
          className="inline-flex rounded-xl p-1 bg-white/60 dark:bg-[#233554] border border-[#1DA4A4]/30 dark:border-[#FDEBA1]/25"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'featured'}
            onClick={() => setActiveTab('featured')}
            className={`px-3.5 py-1.5 rounded-lg text-sm font-medium cursor-pointer transition-colors ${
              activeTab === 'featured'
                ? 'bg-[#1DA4A4] text-white dark:bg-[#FDEBA1] dark:text-[#173061]'
                : 'text-slate-700 dark:text-[#D5E3FA] hover:text-slate-950 dark:hover:text-[#FDEBA1]'
            }`}
          >
            Featured ({FEATURED_PROJECTS.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'github'}
            onClick={() => setActiveTab('github')}
            className={`px-3.5 py-1.5 rounded-lg text-sm font-medium cursor-pointer transition-colors ${
              activeTab === 'github'
                ? 'bg-[#1DA4A4] text-white dark:bg-[#FDEBA1] dark:text-[#173061]'
                : 'text-slate-700 dark:text-[#D5E3FA] hover:text-slate-950 dark:hover:text-[#FDEBA1]'
            }`}
          >
            All GitHub Repos
          </button>
        </div>

        <a
          href="https://github.com/mariosantos-05?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-[#0D7A7A] dark:text-[#8EE8E8] underline decoration-current/50 hover:decoration-current"
        >
          View profile on GitHub ↗
        </a>
      </div>

      {/* Featured Projects */}
      {activeTab === 'featured' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FEATURED_PROJECTS.map((project) => (
            <article
              key={project.name}
              className="flex flex-col justify-between p-4 rounded-xl bg-white/75 dark:bg-[#233554]/90 border border-[#1DA4A4]/30 dark:border-[#FDEBA1]/25 shadow-sm hover:border-[#1DA4A4] dark:hover:border-[#FDEBA1]/70 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-[#FDEBA1]">
                    {project.name}
                  </h3>
                  {project.highlight && (
                    <span className="shrink-0 px-2 py-0.5 text-xs font-semibold rounded-md bg-[#1DA4A4]/15 text-[#0E7C7B] dark:bg-[#FDEBA1]/15 dark:text-[#FDEBA1]">
                      {project.highlight}
                    </span>
                  )}
                </div>
                <p className="text-xs font-medium text-[#0E7C7B] dark:text-[#9BE4E4] mt-0.5">
                  {project.subtitle}
                </p>
                <p className="mt-2 text-sm text-slate-700 dark:text-[#D5E3FA] leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#1DA4A4]/20 dark:border-[#FDEBA1]/15 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs font-mono rounded-md bg-[#D7F3FF]/80 dark:bg-[#173061] text-slate-800 dark:text-[#D5E3FA]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 text-sm font-medium">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0D7A7A] dark:text-[#8EE8E8] underline decoration-current/50 hover:decoration-current"
                  >
                    Source Code ↗
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-0.5 rounded-md bg-[#1DA4A4] hover:bg-[#168A8A] text-white dark:bg-[#FDEBA1] dark:hover:bg-[#f7de7a] dark:text-[#173061] text-xs font-semibold transition-colors"
                    >
                      Live Demo ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Live GitHub Repos */}
      {activeTab === 'github' && (
        <div className="space-y-4">
          {!loading && !error && repos.length > 0 && (
            <div>
              <label htmlFor="repo-search" className="sr-only">
                Filter repositories
              </label>
              <input
                id="repo-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter by repository name, topic, or language..."
                className="w-full px-3.5 py-2 rounded-xl text-sm bg-white/80 dark:bg-[#233554] text-slate-900 dark:text-[#EEF4FF] placeholder:text-slate-500 dark:placeholder:text-[#9AB4DC] border border-[#1DA4A4]/35 dark:border-[#FDEBA1]/25 focus:outline-none focus:ring-2 focus:ring-[#1DA4A4] dark:focus:ring-[#FDEBA1]"
              />
            </div>
          )}

          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="h-28 rounded-xl bg-white/50 dark:bg-[#233554]/60 animate-pulse"
                />
              ))}
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="p-4 rounded-xl bg-white/75 dark:bg-[#233554] border border-[#1DA4A4]/40 dark:border-[#FDEBA1]/35 space-y-2"
            >
              <p className="text-sm font-semibold text-slate-900 dark:text-[#FDEBA1]">
                Unable to load live GitHub repositories right now.
              </p>
              <p className="text-xs text-slate-600 dark:text-[#C5D8F7]">
                {error}. You can browse the Featured tab or view all
                repositories directly on GitHub.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setHasFetched(false);
                    setError(null);
                  }}
                  className="px-3 py-1 rounded-lg text-xs font-medium bg-[#1DA4A4] text-white dark:bg-[#FDEBA1] dark:text-[#173061] cursor-pointer"
                >
                  Retry
                </button>
                <a
                  href="https://github.com/mariosantos-05?tab=repositories"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-lg text-xs font-medium border border-[#1DA4A4] text-[#0E7C7B] dark:border-[#FDEBA1]/60 dark:text-[#FDEBA1]"
                >
                  Open GitHub ↗
                </a>
              </div>
            </div>
          )}

          {!loading && !error && filteredRepos.length === 0 && (
            <p className="text-center py-6 text-sm text-slate-700 dark:text-[#D5E3FA]">
              No repositories match &ldquo;{search}&rdquo;.
            </p>
          )}

          {!loading && !error && filteredRepos.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredRepos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between p-4 rounded-xl bg-white/75 dark:bg-[#233554]/90 border border-[#1DA4A4]/30 dark:border-[#FDEBA1]/25 hover:border-[#1DA4A4] dark:hover:border-[#FDEBA1] transition-colors"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-base font-semibold text-[#0D7A7A] dark:text-[#FDEBA1] group-hover:underline break-all">
                        {repo.name}
                      </h3>
                      <span
                        aria-hidden="true"
                        className="text-xs text-[#1DA4A4] dark:text-[#FDEBA1] shrink-0"
                      >
                        ↗
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-700 dark:text-[#D5E3FA] line-clamp-3">
                      {repo.description || 'Open-source repository on GitHub.'}
                    </p>
                  </div>

                  <div className="mt-3 pt-2 border-t border-[#1DA4A4]/15 dark:border-[#FDEBA1]/15 flex items-center justify-between text-xs text-slate-600 dark:text-[#B8CEF0] font-mono">
                    <span>{repo.language || 'Repository'}</span>
                    {repo.stargazers_count > 0 && (
                      <span>★ {repo.stargazers_count}</span>
                    )}
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
