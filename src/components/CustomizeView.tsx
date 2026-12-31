import { useState } from 'react';
import { Check, Copy, Download, Plus, RotateCcw, Save, Trash2 } from 'lucide-react';
import {
  ACCENT_PRESETS,
  README_PRESETS,
  STATS_THEMES,
  generateReadmeMarkdown,
  getBadgeUrls,
  getStatsCards,
  type ReadmeProfileConfig,
  type SectionVisibility,
} from '../data/readmeData';
import { ResilientImage } from './ResilientImage';

type CustomizerTab = 'identity' | 'about' | 'stack' | 'projects' | 'theme';

interface CustomizeViewProps {
  config: ReadmeProfileConfig;
  onChange: (next: ReadmeProfileConfig) => void;
  onReset: () => void;
  onOpenMarkdown: () => void;
}

export function CustomizeView({
  config,
  onChange,
  onReset,
  onOpenMarkdown,
}: CustomizeViewProps) {
  const [activeTab, setActiveTab] = useState<CustomizerTab>('identity');
  const [copied, setCopied] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [savedToRepo, setSavedToRepo] = useState(false);

  const markdown = generateReadmeMarkdown(config);
  const badges = getBadgeUrls(config);
  const statsCards = getStatsCards(config);

  const updateField = <K extends keyof ReadmeProfileConfig>(
    key: K,
    value: ReadmeProfileConfig[K]
  ) => {
    onChange({ ...config, [key]: value });
  };

  const toggleVisibility = (key: keyof SectionVisibility) => {
    onChange({
      ...config,
      visibility: {
        ...config.visibility,
        [key]: !config.visibility[key],
      },
    });
  };

  const handleSaveToRepo = async () => {
    setIsSaving(true);
    try {
      const res = await fetch('/api/readme', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: markdown }),
      });
      if (res.ok) {
        setSavedToRepo(true);
        window.setTimeout(() => setSavedToRepo(false), 2200);
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleDownloadReadme = () => {
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'README.md';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800/80 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Customize Profile &amp; README
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Tailor your README style, identity, stack, projects, and GitHub stats theme. Changes save automatically.
          </p>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-900 transition-colors whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset to Original</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Visual Customizer Controls */}
        <div className="lg:col-span-7 space-y-6">
          {/* Segmented Section Tabs */}
          <div className="flex flex-wrap items-center gap-1 p-1 bg-zinc-900/90 border border-zinc-800 rounded-xl">
            {(
              [
                { id: 'identity', label: 'Identity & Links' },
                { id: 'about', label: 'About & Focus' },
                { id: 'stack', label: 'Tech Stack' },
                { id: 'projects', label: 'Projects' },
                { id: 'theme', label: 'Theme & Style' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-[100px] px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-zinc-800 text-white'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Panels */}
          <div className="border border-zinc-800 bg-[#0d1117] rounded-2xl p-6 space-y-6">
            {activeTab === 'identity' && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="cfg-username" className="block text-xs font-medium text-zinc-400">
                      GitHub Username / Display Name
                    </label>
                    <input
                      id="cfg-username"
                      type="text"
                      value={config.username}
                      onChange={(e) => updateField('username', e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#090d13] border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="cfg-education" className="block text-xs font-medium text-zinc-400">
                      Education / Location Tag
                    </label>
                    <input
                      id="cfg-education"
                      type="text"
                      value={config.education}
                      onChange={(e) => updateField('education', e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#090d13] border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="cfg-github" className="block text-xs font-medium text-zinc-400">
                    GitHub Profile URL
                  </label>
                  <input
                    id="cfg-github"
                    type="url"
                    value={config.githubUrl}
                    onChange={(e) => updateField('githubUrl', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#090d13] border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="cfg-role" className="block text-xs font-medium text-zinc-400">
                    Headline / Role
                  </label>
                  <input
                    id="cfg-role"
                    type="text"
                    value={config.role}
                    onChange={(e) => updateField('role', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#090d13] border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="cfg-tagline" className="block text-xs font-medium text-zinc-400">
                    Hero Tagline
                  </label>
                  <input
                    id="cfg-tagline"
                    type="text"
                    value={config.tagline}
                    onChange={(e) => updateField('tagline', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#090d13] border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="cfg-motto" className="block text-xs font-medium text-zinc-400">
                    Footer Motto
                  </label>
                  <input
                    id="cfg-motto"
                    type="text"
                    value={config.motto}
                    onChange={(e) => updateField('motto', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#090d13] border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-sky-500"
                  />
                </div>

                <hr className="border-zinc-800/80" />

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-zinc-200">Social Links</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateField('socialLinks', [
                          ...config.socialLinks,
                          { label: 'Portfolio', href: 'https://' },
                        ])
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-700 text-zinc-200 hover:bg-zinc-800 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Link</span>
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {config.socialLinks.map((link, idx) => (
                      <div key={idx} className="grid grid-cols-12 gap-2.5 items-center">
                        <input
                          type="text"
                          aria-label={`Social link ${idx + 1} label`}
                          value={link.label}
                          onChange={(e) => {
                            const next = [...config.socialLinks];
                            next[idx] = { ...next[idx], label: e.target.value };
                            updateField('socialLinks', next);
                          }}
                          placeholder="Label"
                          className="col-span-4 px-3 py-2 text-xs bg-[#090d13] border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-sky-500"
                        />
                        <input
                          type="text"
                          aria-label={`Social link ${idx + 1} URL`}
                          value={link.href}
                          onChange={(e) => {
                            const next = [...config.socialLinks];
                            next[idx] = { ...next[idx], href: e.target.value };
                            updateField('socialLinks', next);
                          }}
                          placeholder="https://..."
                          className="col-span-7 px-3 py-2 text-xs bg-[#090d13] border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-sky-500"
                        />
                        <button
                          type="button"
                          aria-label={`Remove ${link.label}`}
                          onClick={() =>
                            updateField(
                              'socialLinks',
                              config.socialLinks.filter((_, i) => i !== idx)
                            )
                          }
                          className="col-span-1 h-9 rounded-lg border border-zinc-800 text-zinc-400 hover:text-red-400 hover:border-red-500/40 flex items-center justify-center transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {activeTab === 'about' && (
              <>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-zinc-200">About Highlights</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateField('aboutItems', [
                          ...config.aboutItems,
                          { title: 'New Highlight', detail: '' },
                        ])
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-700 text-zinc-200 hover:bg-zinc-800 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add About Item</span>
                    </button>
                  </div>

                  {config.aboutItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="border border-zinc-800/90 bg-[#090d13] rounded-xl p-4 space-y-2.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="text"
                          aria-label={`About item ${idx + 1} title`}
                          value={item.title}
                          onChange={(e) => {
                            const next = [...config.aboutItems];
                            next[idx] = { ...next[idx], title: e.target.value };
                            updateField('aboutItems', next);
                          }}
                          placeholder="Card title"
                          className="flex-1 px-3 py-2 text-xs font-medium bg-[#0d1117] border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-sky-500"
                        />
                        <button
                          type="button"
                          aria-label={`Remove ${item.title}`}
                          onClick={() =>
                            updateField(
                              'aboutItems',
                              config.aboutItems.filter((_, i) => i !== idx)
                            )
                          }
                          className="h-9 w-9 rounded-lg border border-zinc-800 text-zinc-400 hover:text-red-400 flex items-center justify-center transition-colors shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        aria-label={`About item ${idx + 1} detail`}
                        value={item.detail}
                        onChange={(e) => {
                          const next = [...config.aboutItems];
                          next[idx] = { ...next[idx], detail: e.target.value };
                          updateField('aboutItems', next);
                        }}
                        placeholder="Describe this focus or background..."
                        className="w-full px-3 py-2 text-xs bg-[#0d1117] border border-zinc-800 rounded-lg text-zinc-200 focus:outline-none focus:border-sky-500"
                      />
                    </div>
                  ))}
                </div>

                <hr className="border-zinc-800/80" />

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-zinc-200">Current Focus</span>
                    <button
                      type="button"
                      onClick={() => updateField('currentFocus', [...config.currentFocus, ''])}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-700 text-zinc-200 hover:bg-zinc-800 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Focus</span>
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {config.currentFocus.map((focus, idx) => (
                      <div key={idx} className="flex items-center gap-2.5">
                        <input
                          type="text"
                          aria-label={`Focus item ${idx + 1}`}
                          value={focus}
                          onChange={(e) => {
                            const next = [...config.currentFocus];
                            next[idx] = e.target.value;
                            updateField('currentFocus', next);
                          }}
                          placeholder="What are you focusing on?"
                          className="flex-1 px-3 py-2 text-xs bg-[#090d13] border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-sky-500"
                        />
                        <button
                          type="button"
                          aria-label={`Remove focus ${idx + 1}`}
                          onClick={() =>
                            updateField(
                              'currentFocus',
                              config.currentFocus.filter((_, i) => i !== idx)
                            )
                          }
                          className="h-9 w-9 rounded-lg border border-zinc-800 text-zinc-400 hover:text-red-400 flex items-center justify-center transition-colors shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {activeTab === 'stack' && (
              <>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-zinc-200">Tech Stack Categories</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateField('techStack', [
                          ...config.techStack,
                          { area: 'Tools', items: 'Git, Docker' },
                        ])
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-700 text-zinc-200 hover:bg-zinc-800 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Category</span>
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {config.techStack.map((row, idx) => (
                      <div key={idx} className="grid grid-cols-12 gap-2.5 items-center">
                        <input
                          type="text"
                          aria-label={`Stack area ${idx + 1}`}
                          value={row.area}
                          onChange={(e) => {
                            const next = [...config.techStack];
                            next[idx] = { ...next[idx], area: e.target.value };
                            updateField('techStack', next);
                          }}
                          placeholder="Area"
                          className="col-span-4 px-3 py-2 text-xs bg-[#090d13] border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-sky-500"
                        />
                        <input
                          type="text"
                          aria-label={`Stack items ${idx + 1}`}
                          value={row.items}
                          onChange={(e) => {
                            const next = [...config.techStack];
                            next[idx] = { ...next[idx], items: e.target.value };
                            updateField('techStack', next);
                          }}
                          placeholder="React, Vite, TypeScript"
                          className="col-span-7 px-3 py-2 text-xs font-mono bg-[#090d13] border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-sky-500"
                        />
                        <button
                          type="button"
                          aria-label={`Remove ${row.area}`}
                          onClick={() =>
                            updateField(
                              'techStack',
                              config.techStack.filter((_, i) => i !== idx)
                            )
                          }
                          className="col-span-1 h-9 rounded-lg border border-zinc-800 text-zinc-400 hover:text-red-400 flex items-center justify-center transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <hr className="border-zinc-800/80" />

                <div className="space-y-2">
                  <label htmlFor="cfg-skill-icons" className="block text-xs font-medium text-zinc-400">
                    SkillIcons Slugs (comma-separated, e.g. js,ts,python,react,nodejs)
                  </label>
                  <input
                    id="cfg-skill-icons"
                    type="text"
                    value={config.skillIconsList}
                    onChange={(e) => updateField('skillIconsList', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs font-mono bg-[#090d13] border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-sky-500"
                  />
                </div>
              </>
            )}

            {activeTab === 'projects' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-zinc-200">Featured Projects</span>
                  <button
                    type="button"
                    onClick={() =>
                      updateField('featuredProjects', [
                        ...config.featuredProjects,
                        {
                          name: 'new-project',
                          url: `https://github.com/${config.username || 'RayBen445'}/new-project`,
                          description: 'Project description',
                          category: 'Web App',
                        },
                      ])
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-700 text-zinc-200 hover:bg-zinc-800 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Project</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {config.featuredProjects.map((project, idx) => (
                    <div
                      key={idx}
                      className="border border-zinc-800/90 bg-[#090d13] rounded-xl p-4 space-y-3"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
                        <input
                          type="text"
                          aria-label={`Project ${idx + 1} name`}
                          value={project.name}
                          onChange={(e) => {
                            const next = [...config.featuredProjects];
                            next[idx] = { ...next[idx], name: e.target.value };
                            updateField('featuredProjects', next);
                          }}
                          placeholder="Repository name"
                          className="sm:col-span-5 px-3 py-2 text-xs font-semibold bg-[#0d1117] border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-sky-500"
                        />
                        <input
                          type="text"
                          aria-label={`Project ${idx + 1} category`}
                          value={project.category}
                          onChange={(e) => {
                            const next = [...config.featuredProjects];
                            next[idx] = { ...next[idx], category: e.target.value };
                            updateField('featuredProjects', next);
                          }}
                          placeholder="Category"
                          className="sm:col-span-6 px-3 py-2 text-xs bg-[#0d1117] border border-zinc-800 rounded-lg text-zinc-300 focus:outline-none focus:border-sky-500"
                        />
                        <button
                          type="button"
                          aria-label={`Remove ${project.name}`}
                          onClick={() =>
                            updateField(
                              'featuredProjects',
                              config.featuredProjects.filter((_, i) => i !== idx)
                            )
                          }
                          className="sm:col-span-1 h-9 rounded-lg border border-zinc-800 text-zinc-400 hover:text-red-400 flex items-center justify-center transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <input
                        type="url"
                        aria-label={`Project ${idx + 1} URL`}
                        value={project.url}
                        onChange={(e) => {
                          const next = [...config.featuredProjects];
                          next[idx] = { ...next[idx], url: e.target.value };
                          updateField('featuredProjects', next);
                        }}
                        placeholder="https://github.com/..."
                        className="w-full px-3 py-2 text-xs font-mono bg-[#0d1117] border border-zinc-800 rounded-lg text-zinc-300 focus:outline-none focus:border-sky-500"
                      />

                      <input
                        type="text"
                        aria-label={`Project ${idx + 1} description`}
                        value={project.description}
                        onChange={(e) => {
                          const next = [...config.featuredProjects];
                          next[idx] = { ...next[idx], description: e.target.value };
                          updateField('featuredProjects', next);
                        }}
                        placeholder="Short description"
                        className="w-full px-3 py-2 text-xs bg-[#0d1117] border border-zinc-800 rounded-lg text-zinc-200 focus:outline-none focus:border-sky-500"
                      />
                    </div>
                  ))}
                </div>

                <div className="space-y-1.5 pt-2">
                  <label htmlFor="cfg-all-repos" className="block text-xs font-medium text-zinc-400">
                    All Repositories URL
                  </label>
                  <input
                    id="cfg-all-repos"
                    type="url"
                    value={config.allReposUrl}
                    onChange={(e) => updateField('allReposUrl', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs font-mono bg-[#090d13] border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>
            )}

            {activeTab === 'theme' && (
              <>
                <div className="space-y-3">
                  <span className="block text-xs font-medium text-zinc-400">
                    GitHub README Template Style
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {README_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => updateField('readmePreset', preset.id)}
                        className={`text-left p-3.5 rounded-xl border transition-colors space-y-1 ${
                          config.readmePreset === preset.id
                            ? 'border-white bg-zinc-800/90 text-white'
                            : 'border-zinc-800 bg-[#090d13] text-zinc-300 hover:border-zinc-700'
                        }`}
                      >
                        <div className="text-xs font-semibold">{preset.label}</div>
                        <div className="text-[11px] text-zinc-400 leading-snug">
                          {preset.description}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <hr className="border-zinc-800/80" />

                <div className="space-y-3">
                  <span className="block text-xs font-medium text-zinc-400">
                    Accent &amp; Badge Color
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {ACCENT_PRESETS.map((preset) => (
                      <button
                        key={preset.hex}
                        type="button"
                        onClick={() => updateField('accentHex', preset.hex)}
                        className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg border text-xs font-medium transition-colors ${
                          config.accentHex === preset.hex
                            ? 'border-white bg-zinc-800 text-white'
                            : 'border-zinc-800 bg-[#090d13] text-zinc-300 hover:border-zinc-700'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-sm shrink-0"
                          style={{ backgroundColor: `#${preset.hex}` }}
                        />
                        <span className="truncate">{preset.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="cfg-stats-theme" className="block text-xs font-medium text-zinc-400">
                      GitHub Stats Card Theme
                    </label>
                    <select
                      id="cfg-stats-theme"
                      value={config.statsTheme}
                      onChange={(e) =>
                        updateField('statsTheme', e.target.value as ReadmeProfileConfig['statsTheme'])
                      }
                      className="w-full px-3.5 py-2.5 text-xs bg-[#090d13] border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-sky-500"
                    >
                      {STATS_THEMES.map((theme) => (
                        <option key={theme.id} value={theme.id}>
                          {theme.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-medium text-zinc-400">
                      Header Alignment
                    </span>
                    <div className="inline-flex items-center p-1 bg-[#090d13] border border-zinc-800 rounded-lg w-full">
                      {(['center', 'left'] as const).map((align) => (
                        <button
                          key={align}
                          type="button"
                          onClick={() => updateField('headerAlign', align)}
                          className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors ${
                            config.headerAlign === align
                              ? 'bg-zinc-800 text-white'
                              : 'text-zinc-400 hover:text-zinc-200'
                          }`}
                        >
                          {align}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="block text-xs font-medium text-zinc-400">
                    SkillIcons Theme
                  </span>
                  <div className="inline-flex items-center p-1 bg-[#090d13] border border-zinc-800 rounded-lg w-48">
                    {(['dark', 'light'] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => updateField('skillIconsTheme', t)}
                        className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors ${
                          config.skillIconsTheme === t
                            ? 'bg-zinc-800 text-white'
                            : 'text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <hr className="border-zinc-800/80" />

                <div className="space-y-3">
                  <span className="block text-xs font-medium text-zinc-400">
                    Visible README Sections
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {(
                      [
                        { key: 'badges', label: 'Profile Badges' },
                        { key: 'codeBlock', label: 'Code Snapshot' },
                        { key: 'about', label: 'About' },
                        { key: 'techStack', label: 'Tech Stack' },
                        { key: 'skillIcons', label: 'Skill Icons' },
                        { key: 'projects', label: 'Featured Projects' },
                        { key: 'focus', label: 'Current Focus' },
                        { key: 'stats', label: 'GitHub Stats' },
                      ] as const
                    ).map((item) => (
                      <label
                        key={item.key}
                        className="inline-flex items-center gap-2.5 text-xs text-zinc-300 cursor-pointer select-none"
                      >
                        <input
                          type="checkbox"
                          checked={config.visibility[item.key]}
                          onChange={() => toggleVisibility(item.key)}
                          className="w-4 h-4 rounded border-zinc-700 bg-zinc-900 accent-sky-500"
                        />
                        <span>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right: Live Summary Preview & Export */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
          <div className="border border-zinc-800 bg-[#0d1117] rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-zinc-800/80 pb-3">
              <span className="text-xs font-semibold text-zinc-300">Live Card Preview</span>
              <span className="text-xs font-mono text-zinc-500">
                #{config.accentHex} · {config.statsTheme}
              </span>
            </div>

            <div className={config.headerAlign === 'center' ? 'text-center space-y-2' : 'space-y-2'}>
              <h2 className="text-2xl font-bold text-white">{config.username || 'RayBen445'}</h2>
              <p className="text-xs font-medium text-zinc-300">{config.role}</p>
              <p className="text-xs italic text-zinc-400">{config.tagline}</p>

              {config.visibility.badges && (
                <div
                  className={`flex flex-wrap items-center gap-2 pt-2 ${
                    config.headerAlign === 'center' ? 'justify-center' : ''
                  }`}
                >
                  {badges.map((b) => (
                    <ResilientImage
                      key={b.label}
                      src={b.src}
                      alt={b.label}
                      className="h-5 w-auto"
                      fallback={
                        <span className="text-[11px] font-mono text-zinc-400">
                          {b.label}
                        </span>
                      }
                    />
                  ))}
                </div>
              )}
            </div>

            {config.visibility.stats && (
              <div className="pt-2 border-t border-zinc-800/80 space-y-2">
                <div className="text-xs text-zinc-500">Stats Theme Preview</div>
                <ResilientImage
                  src={statsCards[0].src}
                  alt={statsCards[0].title}
                  className="w-full h-auto rounded-lg"
                  fallback={
                    <div className="text-xs font-mono text-zinc-400 py-3 text-center border border-zinc-800 rounded-lg">
                      {statsCards[0].title} ({config.statsTheme})
                    </div>
                  }
                />
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-zinc-800/80">
              <button
                type="button"
                onClick={handleSaveToRepo}
                disabled={isSaving}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-sky-500 text-zinc-950 hover:bg-sky-400 disabled:opacity-60 transition-colors whitespace-nowrap"
              >
                {savedToRepo ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Saved to /README.md</span>
                  </>
                ) : (
                  <>
                    <Save className="w-3.5 h-3.5" />
                    <span>{isSaving ? 'Saving...' : 'Save Directly to /README.md'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDownloadReadme}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-100 hover:bg-zinc-800 transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>

              <button
                type="button"
                onClick={handleCopyMarkdown}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-100 hover:bg-zinc-800 transition-colors whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenMarkdown}
                className="w-full px-4 py-2 text-xs font-medium rounded-lg border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-900 transition-colors"
              >
                Open Full /README.md Editor &amp; Preview
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
