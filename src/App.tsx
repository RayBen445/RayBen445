import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { ProfileView } from './components/ProfileView';
import { CustomizeView } from './components/CustomizeView';
import { ReadmeEditorView } from './components/ReadmeEditorView';
import {
  DEFAULT_PROFILE_CONFIG,
  generateReadmeMarkdown,
  type ReadmeProfileConfig,
} from './data/readmeData';

const STORAGE_KEY = 'rayben445_readme_config_v3';

type AppView = 'profile' | 'customize' | 'markdown';

function loadSavedConfig(): ReadmeProfileConfig {
  if (typeof window === 'undefined') return DEFAULT_PROFILE_CONFIG;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<ReadmeProfileConfig>;
    return {
      ...DEFAULT_PROFILE_CONFIG,
      ...parsed,
      visibility: {
        ...DEFAULT_PROFILE_CONFIG.visibility,
        ...(parsed.visibility ?? {}),
      },
    };
  } catch {
    return DEFAULT_PROFILE_CONFIG;
  }
}

export function App() {
  const [view, setView] = useState<AppView>('profile');
  const [config, setConfig] = useState<ReadmeProfileConfig>(loadSavedConfig);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // localStorage quota or restricted context
    }
  }, [config]);

  const handleDownloadReadme = () => {
    const markdown = generateReadmeMarkdown(config);
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'README.md';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#090d13] text-zinc-100 flex flex-col">
      {/* 3-Zone Top Bar Contract */}
      <header className="border-b border-zinc-800/80 bg-[#090d13]/90 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-[1160px] mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setView('profile')}
            className="text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            {config.username || 'RayBen445'}
          </button>

          <nav className="flex items-center gap-6 text-sm font-medium">
            <button
              type="button"
              onClick={() => setView('profile')}
              className={`transition-colors whitespace-nowrap shrink-0 ${
                view === 'profile'
                  ? 'text-white underline underline-offset-8'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Profile
            </button>
            <button
              type="button"
              onClick={() => setView('customize')}
              className={`transition-colors whitespace-nowrap shrink-0 ${
                view === 'customize'
                  ? 'text-white underline underline-offset-8'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Customize
            </button>
            <button
              type="button"
              onClick={() => setView('markdown')}
              className={`transition-colors whitespace-nowrap shrink-0 ${
                view === 'markdown'
                  ? 'text-white underline underline-offset-8'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              README.md
            </button>
          </nav>

          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleDownloadReadme}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-sky-500 text-zinc-950 hover:bg-sky-400 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download README</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {view === 'profile' && (
          <ProfileView
            config={config}
            onOpenCustomize={() => setView('customize')}
            onOpenMarkdown={() => setView('markdown')}
          />
        )}
        {view === 'customize' && (
          <CustomizeView
            config={config}
            onChange={setConfig}
            onReset={() => setConfig(DEFAULT_PROFILE_CONFIG)}
            onOpenMarkdown={() => setView('markdown')}
          />
        )}
        {view === 'markdown' && <ReadmeEditorView config={config} />}
      </main>

      <footer className="border-t border-zinc-800/80 py-6 px-6 text-xs text-zinc-500">
        <div className="max-w-[1040px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <span>
            {config.username} · {config.motto}
          </span>
          <a
            href={config.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-zinc-200 hover:underline whitespace-nowrap"
          >
            {config.githubUrl.replace(/^https?:\/\//, '')}
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
