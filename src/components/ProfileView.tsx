import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, ExternalLink, SlidersHorizontal, Terminal } from 'lucide-react';
import {
  generateReadmeMarkdown,
  getBadgeUrls,
  getSkillIconsUrl,
  getStatsCards,
  type ReadmeProfileConfig,
} from '../data/readmeData';
import { CodeIdentityCard } from './CodeIdentityCard';
import { ResilientImage } from './ResilientImage';

interface LiveGitHubStats {
  login: string;
  publicRepos: number;
  followers: number;
  following: number;
  totalStars: number;
  languages: { name: string; count: number; percentage: number }[];
}

interface ProfileViewProps {
  config: ReadmeProfileConfig;
  onOpenCustomize: () => void;
  onOpenMarkdown: () => void;
}

export function ProfileView({ config, onOpenCustomize, onOpenMarkdown }: ProfileViewProps) {
  const [copiedReadme, setCopiedReadme] = useState(false);
  const [liveStats, setLiveStats] = useState<LiveGitHubStats | null>(null);

  const accentColor = `#${config.accentHex}`;
  const accentStyle = { color: accentColor };
  const badges = getBadgeUrls(config);
  const skillIconsUrl = getSkillIconsUrl(config);
  const statsCards = getStatsCards(config);

  useEffect(() => {
    let active = true;
    const username = config.username.trim() || 'RayBen445';
    const loadStats = async () => {
      try {
        const res = await fetch(`/api/github-stats?username=${encodeURIComponent(username)}`);
        if (!res.ok) return;
        const data = (await res.json()) as LiveGitHubStats;
        if (active && data && typeof data.publicRepos === 'number') {
          setLiveStats(data);
        }
      } catch {
        // Fallback silently to SVG cards
      }
    };
    void loadStats();
    return () => {
      active = false;
    };
  }, [config.username]);

  const totalTechCount = config.techStack.reduce((sum, area) => {
    const count = area.items
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean).length;
    return sum + count;
  }, 0);

  const handleCopyReadme = async () => {
    try {
      await navigator.clipboard.writeText(generateReadmeMarkdown(config));
      setCopiedReadme(true);
      window.setTimeout(() => setCopiedReadme(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="max-w-[1140px] mx-auto px-6 py-10 lg:py-14 space-y-16">
      {/* Split Hero Section */}
      <section className="space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Identity, Bio & Actions */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="text-xs font-mono tracking-wide" style={accentStyle}>
                {config.username || 'RayBen445'} · {config.education}
              </div>

              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
                {config.tagline || 'Turning ideas into practical products.'}
              </h1>

              <p className="text-base sm:text-lg font-medium text-zinc-300">
                {config.role}
              </p>

              {/* Social Links */}
              {config.socialLinks.length > 0 && (
                <nav
                  aria-label="Social links"
                  className="flex flex-wrap items-center gap-x-3.5 gap-y-2 pt-1 text-sm"
                >
                  {config.socialLinks.map((link, idx) => (
                    <div key={`${link.label}-${idx}`} className="inline-flex items-center gap-3.5">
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

              {/* Live Badges */}
              {config.visibility.badges && (
                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  {badges.map((badge) => (
                    <ResilientImage
                      key={badge.label}
                      src={badge.src}
                      alt={badge.label}
                      className="h-5 w-auto rounded-sm"
                      fallback={
                        <span className="text-xs font-mono text-zinc-400">
                          {badge.fallbackText}
                        </span>
                      }
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Hero Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleCopyReadme}
                style={{ backgroundColor: accentColor }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg text-zinc-950 hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
              >
                {copiedReadme ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied README.md</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Upgraded README.md</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenCustomize}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-lg border border-zinc-800 bg-[#0d1117] text-zinc-200 hover:border-zinc-700 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Customize</span>
              </button>

              <button
                type="button"
                onClick={onOpenMarkdown}
                className="px-3 py-2.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Edit /README.md →
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Code Identity Card */}
          <div className="lg:col-span-6">
            <CodeIdentityCard config={config} />
          </div>
        </div>

        {/* Full-Width 4-Column Highlights Row below the split */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-zinc-800/90 bg-[#0d1117] rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-zinc-800/80">
          <div className="p-5 space-y-1">
            <div className="text-xl font-bold text-white tabular-nums">
              {liveStats ? liveStats.publicRepos : config.featuredProjects.length}
            </div>
            <div className="text-xs text-zinc-400">
              {liveStats ? 'Public GitHub Repos' : 'Featured Repositories'}
            </div>
          </div>
          <div className="p-5 space-y-1">
            <div className="text-xl font-bold text-white tabular-nums">{totalTechCount}+</div>
            <div className="text-xs text-zinc-400">Core Technologies</div>
          </div>
          <div className="p-5 space-y-1">
            <div className="text-xl font-bold text-white tabular-nums">
              {liveStats ? liveStats.followers : config.education || 'LAUTECH'}
            </div>
            <div className="text-xs text-zinc-400">
              {liveStats ? 'GitHub Followers' : 'Academic Track'}
            </div>
          </div>
          <div className="p-5 space-y-1">
            <div className="text-xl font-bold text-white tabular-nums">
              {liveStats ? `${liveStats.totalStars} Stars` : 'Full-Stack & AI'}
            </div>
            <div className="text-xs text-zinc-400">
              {liveStats ? 'Across Public Repos' : 'Primary Focus'}
            </div>
          </div>
        </div>
      </section>

      {/* 01. About */}
      {config.visibility.about && config.aboutItems.length > 0 && (
        <section id="about" className="space-y-6 scroll-mt-24">
          <div className="flex items-baseline justify-between gap-4 border-b border-zinc-800/80 pb-3">
            <h2 className="text-xl font-semibold tracking-tight text-white">01. About</h2>
            <span className="text-xs text-zinc-500">Background &amp; Direction</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {config.aboutItems.map((item, idx) => (
              <div
                key={`${item.title}-${idx}`}
                className="border border-zinc-800/90 bg-[#0d1117] rounded-xl p-6 space-y-2.5"
              >
                <div className="text-xs font-mono tabular-nums" style={accentStyle}>
                  0{idx + 1}
                </div>
                <h3 className="text-base font-semibold text-zinc-100">{item.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 02. Featured Projects */}
      {config.visibility.projects && config.featuredProjects.length > 0 && (
        <section id="projects" className="space-y-6 scroll-mt-24">
          <div className="flex items-baseline justify-between gap-4 border-b border-zinc-800/80 pb-3">
            <h2 className="text-xl font-semibold tracking-tight text-white">
              02. Featured Projects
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
                className="group border border-zinc-800/90 bg-[#0d1117] hover:border-zinc-600 rounded-xl p-6 flex flex-col justify-between gap-5 transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
                    <span>{project.category}</span>
                    <span className="font-mono tabular-nums">0{idx + 1}</span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold text-zinc-100 group-hover:text-white transition-colors">
                      {project.name}
                    </h3>
                    <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-zinc-200 transition-colors shrink-0" />
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed">{project.description}</p>
                </div>
                <div className="text-xs font-mono text-zinc-500 group-hover:text-zinc-300 transition-colors truncate pt-3 border-t border-zinc-800/70">
                  {project.url.replace(/^https?:\/\//, '')}
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* 03. Tech Stack */}
      {config.visibility.techStack && config.techStack.length > 0 && (
        <section id="tech-stack" className="space-y-6 scroll-mt-24">
          <div className="flex items-baseline justify-between gap-4 border-b border-zinc-800/80 pb-3">
            <h2 className="text-xl font-semibold tracking-tight text-white">03. Tech Stack</h2>
            <span className="text-xs text-zinc-500">Languages · Frameworks · Infrastructure</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {config.techStack.map((row, idx) => (
              <div
                key={`${row.area}-${idx}`}
                className="border border-zinc-800/90 bg-[#0d1117] rounded-xl p-5 space-y-3"
              >
                <div className="text-xs font-semibold text-zinc-400">{row.area}</div>
                <div className="font-mono text-sm text-zinc-200 leading-relaxed">
                  {row.items
                    .split(',')
                    .map((s) => s.trim())
                    .filter(Boolean)
                    .join(' · ')}
                </div>
              </div>
            ))}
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

      {/* 04. Current Focus */}
      {config.visibility.focus && config.currentFocus.length > 0 && (
        <section id="focus" className="space-y-6 scroll-mt-24">
          <div className="flex items-baseline justify-between gap-4 border-b border-zinc-800/80 pb-3">
            <h2 className="text-xl font-semibold tracking-tight text-white">04. Current Focus</h2>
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

      {/* 05. GitHub Stats */}
      {config.visibility.stats && (
        <section id="stats" className="space-y-6 scroll-mt-24">
          <div className="flex items-baseline justify-between gap-4 border-b border-zinc-800/80 pb-3">
            <h2 className="text-xl font-semibold tracking-tight text-white">05. GitHub Analytics</h2>
            <a
              href={config.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-zinc-400 hover:text-zinc-200 hover:underline whitespace-nowrap"
            >
              @{config.username}
            </a>
          </div>

          {/* Live GitHub API Language Breakdown */}
          {liveStats && liveStats.languages.length > 0 && (
            <div className="border border-zinc-800/90 bg-[#0d1117] rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-semibold text-zinc-100">
                  Live Repository Language Distribution
                </span>
                <span className="text-xs font-mono text-zinc-400 tabular-nums">
                  {liveStats.publicRepos} repos · {liveStats.totalStars} stars · {liveStats.followers} followers
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {liveStats.languages.map((lang) => (
                  <div key={lang.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono text-zinc-200">{lang.name}</span>
                      <span className="font-mono text-zinc-400 tabular-nums">
                        {lang.percentage}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${lang.percentage}%`,
                          backgroundColor: accentColor,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Working GitHub Profile Summary SVG Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {statsCards.slice(0, 2).map((card) => (
              <a
                key={card.id}
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-zinc-800/90 bg-[#0d1117] rounded-xl p-4 flex items-center justify-center min-h-[190px] hover:border-zinc-700 transition-colors"
              >
                <ResilientImage
                  src={card.src}
                  alt={card.title}
                  className="max-h-[185px] w-auto max-w-full"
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

          {/* Streak & Activity Graph */}
          <div className="grid grid-cols-1 gap-6">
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

            <a
              href={statsCards[3].href}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-zinc-800/90 bg-[#0d1117] rounded-xl p-4 flex items-center justify-center min-h-[180px] hover:border-zinc-700 transition-colors"
            >
              <ResilientImage
                src={statsCards[3].src}
                alt={statsCards[3].title}
                className="w-full max-w-[780px] h-auto"
                fallback={
                  <div className="text-center space-y-2 py-4">
                    <Terminal className="w-5 h-5 mx-auto" style={accentStyle} />
                    <div className="text-sm font-medium text-zinc-200">
                      {statsCards[3].title}
                    </div>
                    <div className="text-xs text-zinc-400">{statsCards[3].fallbackSummary}</div>
                  </div>
                }
              />
            </a>
          </div>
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
