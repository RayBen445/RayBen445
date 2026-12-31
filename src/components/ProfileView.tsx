import { ArrowUpRight, ExternalLink, SlidersHorizontal, Terminal } from 'lucide-react';
import {
  getBadgeUrls,
  getSkillIconsUrl,
  getStatsCards,
  type ReadmeProfileConfig,
} from '../data/readmeData';
import { ResilientImage } from './ResilientImage';

interface ProfileViewProps {
  config: ReadmeProfileConfig;
  onOpenCustomize: () => void;
}

export function ProfileView({ config, onOpenCustomize }: ProfileViewProps) {
  const accentStyle = { color: `#${config.accentHex}` };
  const badges = getBadgeUrls(config);
  const skillIconsUrl = getSkillIconsUrl(config);
  const statsCards = getStatsCards(config);
  const isCentered = config.headerAlign === 'center';

  return (
    <div className="max-w-[1040px] mx-auto px-6 py-12 lg:py-16 space-y-16">
      {/* Hero Section */}
      <section
        className={`space-y-6 pb-12 border-b border-zinc-800/80 ${
          isCentered ? 'text-center' : 'text-left'
        }`}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <span
              className={`text-xs font-mono tracking-wide ${isCentered ? 'mx-auto' : ''}`}
              style={accentStyle}
            >
              github.com/{config.username || 'RayBen445'}
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
            {config.username || 'RayBen445'}
          </h1>
          <p className="text-lg sm:text-xl font-medium text-zinc-200">{config.role}</p>
          <p
            className={`text-sm sm:text-base italic text-zinc-400 max-w-[65ch] ${
              isCentered ? 'mx-auto' : ''
            }`}
          >
            {config.tagline}
          </p>
        </div>

        {/* Social & Contact Links */}
        {config.socialLinks.length > 0 && (
          <nav
            aria-label="Social links"
            className={`flex flex-wrap items-center gap-x-4 gap-y-2 text-sm ${
              isCentered ? 'justify-center' : 'justify-start'
            }`}
          >
            {config.socialLinks.map((link, idx) => (
              <div key={`${link.label}-${idx}`} className="inline-flex items-center gap-4">
                <a
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  style={accentStyle}
                  className="hover:underline transition-opacity hover:opacity-85 whitespace-nowrap"
                >
                  {link.label}
                </a>
                {idx < config.socialLinks.length - 1 && (
                  <span className="text-zinc-700" aria-hidden="true">
                    ·
                  </span>
                )}
              </div>
            ))}
          </nav>
        )}

        {/* Live GitHub Profile Badges */}
        {config.visibility.badges && (
          <div
            className={`flex flex-wrap items-center gap-3 pt-1 ${
              isCentered ? 'justify-center' : 'justify-start'
            }`}
          >
            {badges.map((badge) => (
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
        )}

        <div className={`pt-2 ${isCentered ? 'flex justify-center' : ''}`}>
          <button
            type="button"
            onClick={onOpenCustomize}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border border-zinc-800 bg-[#0d1117] text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors whitespace-nowrap"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" style={accentStyle} />
            <span>Customize Profile &amp; README</span>
          </button>
        </div>
      </section>

      {/* About */}
      {config.visibility.about && config.aboutItems.length > 0 && (
        <section id="about" className="space-y-6 scroll-mt-24">
          <div className="flex items-baseline justify-between gap-4 border-b border-zinc-800/80 pb-3">
            <h2 className="text-xl font-semibold tracking-tight text-white">About</h2>
            <span className="text-xs text-zinc-500">Background &amp; Direction</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {config.aboutItems.map((item, idx) => (
              <div
                key={`${item.title}-${idx}`}
                className="border border-zinc-800/90 bg-[#0d1117] rounded-xl p-6 space-y-2.5"
              >
                <h3 className="text-sm font-semibold text-zinc-100">{item.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Tech Stack */}
      {config.visibility.techStack && config.techStack.length > 0 && (
        <section id="tech-stack" className="space-y-6 scroll-mt-24">
          <div className="flex items-baseline justify-between gap-4 border-b border-zinc-800/80 pb-3">
            <h2 className="text-xl font-semibold tracking-tight text-white">Tech Stack</h2>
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
                {config.techStack.map((row, idx) => (
                  <tr key={`${row.area}-${idx}`} className="hover:bg-zinc-900/30 transition-colors">
                    <td className="py-3.5 px-5 text-sm font-medium text-zinc-200 whitespace-nowrap">
                      {row.area}
                    </td>
                    <td className="py-3.5 px-5 text-sm font-mono text-zinc-300">
                      {row.items
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean)
                        .join(' · ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {config.visibility.skillIcons && (
            <div className="pt-1">
              <ResilientImage
                src={skillIconsUrl}
                alt="Tech stack icons"
                className="h-10 w-auto max-w-full"
                fallback={
                  <div className="text-xs font-mono text-zinc-400 border border-zinc-800/80 bg-[#0d1117] rounded-lg px-4 py-3">
                    {config.skillIconsList}
                  </div>
                }
              />
            </div>
          )}
        </section>
      )}

      {/* Featured Projects */}
      {config.visibility.projects && config.featuredProjects.length > 0 && (
        <section id="projects" className="space-y-6 scroll-mt-24">
          <div className="flex items-baseline justify-between gap-4 border-b border-zinc-800/80 pb-3">
            <h2 className="text-xl font-semibold tracking-tight text-white">
              Featured Projects
            </h2>
            {config.allReposUrl && (
              <a
                href={config.allReposUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={accentStyle}
                className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline whitespace-nowrap"
              >
                <span>View all repositories</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {config.featuredProjects.map((project, idx) => (
              <a
                key={`${project.name}-${idx}`}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-zinc-800/90 bg-[#0d1117] hover:border-zinc-600 rounded-xl p-6 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-2">
                  <div className="text-xs text-zinc-500">{project.category}</div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base font-semibold text-zinc-100 group-hover:text-white transition-colors">
                      {project.name}
                    </h3>
                    <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-zinc-200 transition-colors shrink-0" />
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed">{project.description}</p>
                </div>
                <div className="text-xs font-mono text-zinc-500 group-hover:text-zinc-300 transition-colors truncate">
                  {project.url.replace(/^https?:\/\//, '')}
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Current Focus */}
      {config.visibility.focus && config.currentFocus.length > 0 && (
        <section id="focus" className="space-y-6 scroll-mt-24">
          <div className="flex items-baseline justify-between gap-4 border-b border-zinc-800/80 pb-3">
            <h2 className="text-xl font-semibold tracking-tight text-white">Current Focus</h2>
            <span className="text-xs text-zinc-500">Active Exploration</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {config.currentFocus.map((focus, idx) => (
              <div
                key={`${focus}-${idx}`}
                className="border border-zinc-800/80 bg-[#0d1117] rounded-xl px-5 py-4 flex items-start gap-3.5"
              >
                <span className="font-mono text-xs tabular-nums pt-0.5" style={accentStyle}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="text-sm text-zinc-200 leading-relaxed">{focus}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* GitHub Stats */}
      {config.visibility.stats && (
        <section id="stats" className="space-y-6 scroll-mt-24">
          <div className="flex items-baseline justify-between gap-4 border-b border-zinc-800/80 pb-3">
            <h2 className="text-xl font-semibold tracking-tight text-white">GitHub Stats</h2>
            <a
              href={config.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-zinc-400 hover:text-zinc-200 hover:underline whitespace-nowrap"
            >
              @{config.username}
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {statsCards.slice(0, 2).map((card) => (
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
                      <Terminal className="w-5 h-5 mx-auto" style={accentStyle} />
                      <div className="text-sm font-medium text-zinc-200">{card.title}</div>
                      <div className="text-xs text-zinc-400">{card.fallbackSummary}</div>
                    </div>
                  }
                />
              </a>
            ))}
          </div>

          <a
            href={statsCards[2].href}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-zinc-800/90 bg-[#0d1117] rounded-xl p-4 flex items-center justify-center min-h-[180px] hover:border-zinc-700 transition-colors"
          >
            <ResilientImage
              src={statsCards[2].src}
              alt={statsCards[2].title}
              className="max-h-[190px] w-auto max-w-full"
              fallback={
                <div className="text-center space-y-2 py-4">
                  <Terminal className="w-5 h-5 mx-auto" style={accentStyle} />
                  <div className="text-sm font-medium text-zinc-200">
                    {statsCards[2].title}
                  </div>
                  <div className="text-xs text-zinc-400">{statsCards[2].fallbackSummary}</div>
                </div>
              }
            />
          </a>
        </section>
      )}

      {/* Closing Motto */}
      {config.motto.trim() && (
        <section className="pt-8 border-t border-zinc-800/80 text-center">
          <p className="text-sm italic text-zinc-400">{config.motto}</p>
        </section>
      )}
    </div>
  );
}
