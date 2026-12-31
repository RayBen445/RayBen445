import { ArrowUpRight, ExternalLink, Terminal } from 'lucide-react';
import {
  ABOUT_ITEMS,
  CURRENT_FOCUS,
  FEATURED_PROJECTS,
  PROFILE,
  PROFILE_BADGES,
  SKILL_ICONS_URL,
  SOCIAL_LINKS,
  STATS_CARDS,
  TECH_STACK,
} from '../data/readmeData';
import { ResilientImage } from './ResilientImage';

export function ProfileView() {
  return (
    <div className="max-w-[1040px] mx-auto px-6 py-12 lg:py-16 space-y-16">
      {/* Hero Section */}
      <section className="space-y-6 pb-12 border-b border-zinc-800/80">
        <div className="space-y-3">
          <div className="text-xs font-mono text-sky-400 tracking-wide">
            github.com/RayBen445
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
            {PROFILE.username}
          </h1>
          <p className="text-lg sm:text-xl font-medium text-zinc-200">
            {PROFILE.role}
          </p>
          <p className="text-sm sm:text-base italic text-zinc-400 max-w-[65ch]">
            {PROFILE.tagline}
          </p>
        </div>

        {/* Social & Contact Links */}
        <nav aria-label="Social links" className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          {SOCIAL_LINKS.map((link, idx) => (
            <div key={link.label} className="inline-flex items-center gap-4">
              <a
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="text-sky-400 hover:text-sky-300 hover:underline transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
              {idx < SOCIAL_LINKS.length - 1 && (
                <span className="text-zinc-700" aria-hidden="true">
                  ·
                </span>
              )}
            </div>
          ))}
        </nav>

        {/* Live GitHub Profile Badges */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {PROFILE_BADGES.map((badge) => (
            <ResilientImage
              key={badge.label}
              src={badge.src}
              alt={badge.label}
              className="h-6 w-auto rounded-sm"
              fallback={
                <span className="text-xs font-mono text-zinc-400">
                  {badge.fallbackText}
                </span>
              }
            />
          ))}
        </div>
      </section>

      {/* 01. About */}
      <section id="about" className="space-y-6 scroll-mt-24">
        <div className="flex items-baseline justify-between gap-4 border-b border-zinc-800/80 pb-3">
          <h2 className="text-xl font-semibold tracking-tight text-white">01. About</h2>
          <span className="text-xs text-zinc-500">LAUTECH · Tech &amp; Economics</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ABOUT_ITEMS.map((item) => (
            <div
              key={item.title}
              className="border border-zinc-800/90 bg-[#0d1117] rounded-xl p-6 space-y-2.5"
            >
              <h3 className="text-sm font-semibold text-zinc-100">{item.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 02. Tech Stack */}
      <section id="tech-stack" className="space-y-6 scroll-mt-24">
        <div className="flex items-baseline justify-between gap-4 border-b border-zinc-800/80 pb-3">
          <h2 className="text-xl font-semibold tracking-tight text-white">02. Tech Stack</h2>
          <span className="text-xs text-zinc-500">Languages · Frameworks · Infrastructure</span>
        </div>

        <div className="border border-zinc-800/90 bg-[#0d1117] rounded-xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-800/90 bg-zinc-900/50">
                <th className="py-3.5 px-5 text-xs font-semibold text-zinc-400 w-40">Area</th>
                <th className="py-3.5 px-5 text-xs font-semibold text-zinc-400">Technologies</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/70">
              {TECH_STACK.map((row) => (
                <tr key={row.area} className="hover:bg-zinc-900/30 transition-colors">
                  <td className="py-3.5 px-5 text-sm font-medium text-zinc-200 whitespace-nowrap">
                    {row.area}
                  </td>
                  <td className="py-3.5 px-5 text-sm font-mono text-zinc-300">
                    {row.items.join(' · ')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pt-1">
          <ResilientImage
            src={SKILL_ICONS_URL}
            alt="Tech stack icons: JavaScript, TypeScript, Python, React, Node.js, Express, SQLite, Docker, Linux, Git, VS Code, Vercel"
            className="h-10 w-auto max-w-full"
            fallback={
              <div className="text-xs font-mono text-zinc-400 border border-zinc-800/80 bg-[#0d1117] rounded-lg px-4 py-3">
                JS · TS · Python · React · Node.js · Express · SQLite · Docker · Linux · Git · VS Code · Vercel
              </div>
            }
          />
        </div>
      </section>

      {/* 03. Featured Projects */}
      <section id="projects" className="space-y-6 scroll-mt-24">
        <div className="flex items-baseline justify-between gap-4 border-b border-zinc-800/80 pb-3">
          <h2 className="text-xl font-semibold tracking-tight text-white">
            03. Featured Projects
          </h2>
          <a
            href={PROFILE.allReposUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 hover:text-sky-300 hover:underline whitespace-nowrap"
          >
            <span>View all repositories</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FEATURED_PROJECTS.map((project) => (
            <a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group border border-zinc-800/90 bg-[#0d1117] hover:border-sky-500/60 rounded-xl p-6 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2">
                <div className="text-xs text-zinc-500">{project.category}</div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-semibold text-zinc-100 group-hover:text-sky-400 transition-colors">
                    {project.name}
                  </h3>
                  <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-sky-400 transition-colors shrink-0" />
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">{project.description}</p>
              </div>
              <div className="text-xs font-mono text-zinc-500 group-hover:text-zinc-300 transition-colors">
                github.com/RayBen445/{project.name}
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 04. Current Focus */}
      <section id="focus" className="space-y-6 scroll-mt-24">
        <div className="flex items-baseline justify-between gap-4 border-b border-zinc-800/80 pb-3">
          <h2 className="text-xl font-semibold tracking-tight text-white">04. Current Focus</h2>
          <span className="text-xs text-zinc-500">Active Exploration</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CURRENT_FOCUS.map((focus, idx) => (
            <div
              key={focus}
              className="border border-zinc-800/80 bg-[#0d1117] rounded-xl px-5 py-4 flex items-start gap-3.5"
            >
              <span className="font-mono text-xs text-sky-400 tabular-nums pt-0.5">
                0{idx + 1}
              </span>
              <p className="text-sm text-zinc-200 leading-relaxed">{focus}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 05. GitHub Stats */}
      <section id="stats" className="space-y-6 scroll-mt-24">
        <div className="flex items-baseline justify-between gap-4 border-b border-zinc-800/80 pb-3">
          <h2 className="text-xl font-semibold tracking-tight text-white">05. GitHub Stats</h2>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-zinc-400 hover:text-zinc-200 hover:underline whitespace-nowrap"
          >
            @RayBen445
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {STATS_CARDS.slice(0, 2).map((card) => (
            <a
              key={card.id}
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-zinc-800/90 bg-[#0d1117] rounded-xl p-4 flex items-center justify-center min-h-[180px] hover:border-zinc-700 transition-colors"
            >
              <ResilientImage
                src={card.src}
                alt={card.title}
                className="max-h-[175px] w-auto max-w-full"
                fallback={
                  <div className="text-center space-y-2 py-4">
                    <Terminal className="w-5 h-5 text-sky-400 mx-auto" />
                    <div className="text-sm font-medium text-zinc-200">{card.title}</div>
                    <div className="text-xs text-zinc-400">{card.fallbackSummary}</div>
                  </div>
                }
              />
            </a>
          ))}
        </div>

        <a
          href={STATS_CARDS[2].href}
          target="_blank"
          rel="noopener noreferrer"
          className="border border-zinc-800/90 bg-[#0d1117] rounded-xl p-4 flex items-center justify-center min-h-[180px] hover:border-zinc-700 transition-colors"
        >
          <ResilientImage
            src={STATS_CARDS[2].src}
            alt={STATS_CARDS[2].title}
            className="max-h-[190px] w-auto max-w-full"
            fallback={
              <div className="text-center space-y-2 py-4">
                <Terminal className="w-5 h-5 text-sky-400 mx-auto" />
                <div className="text-sm font-medium text-zinc-200">
                  {STATS_CARDS[2].title}
                </div>
                <div className="text-xs text-zinc-400">{STATS_CARDS[2].fallbackSummary}</div>
              </div>
            }
          />
        </a>
      </section>

      {/* Closing Motto */}
      <section className="pt-8 border-t border-zinc-800/80 text-center">
        <p className="text-sm italic text-zinc-400">{PROFILE.motto}</p>
      </section>
    </div>
  );
}
