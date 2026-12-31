import { useState } from 'react';
import { Code2, Eye } from 'lucide-react';
import { ProfileView } from './components/ProfileView';
import { ReadmeEditorView } from './components/ReadmeEditorView';
import { PROFILE } from './data/readmeData';

export function App() {
  const [mode, setMode] = useState<'profile' | 'editor'>('profile');

  return (
    <div className="min-h-screen bg-[#090d13] text-zinc-100 flex flex-col">
      {/* 3-Zone Top Bar Contract */}
      <header className="border-b border-zinc-800/80 bg-[#090d13]/90 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-[1160px] mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={() => setMode('profile')}
            className="text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            {PROFILE.username}
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400">
            <a
              href="#about"
              onClick={() => setMode('profile')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#tech-stack"
              onClick={() => setMode('profile')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Tech Stack
            </a>
            <a
              href="#projects"
              onClick={() => setMode('profile')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Projects
            </a>
            <a
              href="#focus"
              onClick={() => setMode('profile')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Focus
            </a>
            <a
              href="#stats"
              onClick={() => setMode('profile')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Stats
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMode((prev) => (prev === 'profile' ? 'editor' : 'profile'))}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-sky-500 text-zinc-950 hover:bg-sky-400 transition-colors whitespace-nowrap shrink-0"
            >
              {mode === 'profile' ? (
                <>
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Edit README</span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Profile</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {mode === 'profile' ? <ProfileView /> : <ReadmeEditorView />}
      </main>

      <footer className="border-t border-zinc-800/80 py-6 px-6 text-xs text-zinc-500">
        <div className="max-w-[1040px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <span>
            {PROFILE.username} · {PROFILE.motto}
          </span>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-zinc-200 hover:underline whitespace-nowrap"
          >
            github.com/RayBen445
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
