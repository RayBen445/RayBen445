import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { generateProfileCodeBlock, type ReadmeProfileConfig } from '../data/readmeData';

interface CodeIdentityCardProps {
  config: ReadmeProfileConfig;
}

export function CodeIdentityCard({ config }: CodeIdentityCardProps) {
  const [activeFile, setActiveFile] = useState<'profile' | 'ethos'>('profile');
  const [copied, setCopied] = useState(false);

  const varName = (config.username || 'rayben').toLowerCase().replace(/[^a-z0-9]/g, '') || 'rayben';
  const languages = (config.techStack[0]?.items || 'TypeScript, Python')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 5);

  const focusItems = config.currentFocus.filter((f) => f.trim()).slice(0, 3);

  const handleCopySnippet = async () => {
    const text =
      activeFile === 'profile'
        ? generateProfileCodeBlock(config)
        : [
            'Being a developer is like a craft...',
            'Start with an idea, build with excitement,',
            'debug the errors, ship what works,',
            'and keep learning for the next feature.',
          ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="h-full border border-zinc-800 bg-[#06080c] rounded-2xl overflow-hidden flex flex-col justify-between">
      {/* Editor Header */}
      <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-zinc-800/90 bg-[#0b0f17]">
        <div className="inline-flex items-center gap-1 bg-zinc-900/80 border border-zinc-800 rounded-lg p-0.5">
          <button
            type="button"
            onClick={() => setActiveFile('profile')}
            className={`px-3 py-1 text-xs font-mono rounded-md transition-colors whitespace-nowrap ${
              activeFile === 'profile'
                ? 'bg-zinc-800 text-white'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {varName}.ts
          </button>
          <button
            type="button"
            onClick={() => setActiveFile('ethos')}
            className={`px-3 py-1 text-xs font-mono rounded-md transition-colors whitespace-nowrap ${
              activeFile === 'ethos'
                ? 'bg-zinc-800 text-white'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            ethos.md
          </button>
        </div>

        <button
          type="button"
          onClick={handleCopySnippet}
          aria-label="Copy snippet"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs text-zinc-400 hover:text-zinc-100 rounded-md hover:bg-zinc-800/60 transition-colors whitespace-nowrap"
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
      </div>

      {/* Code Body */}
      <div className="flex-1 p-6 font-mono text-[13px] sm:text-[13.5px] leading-[1.75] overflow-x-auto flex flex-col justify-center">
        {activeFile === 'profile' ? (
          <pre className="m-0 text-zinc-200 whitespace-pre-wrap break-words">
            <code>
              <span className="text-purple-400">const</span>{' '}
              <span className="text-sky-400 font-semibold">{varName}</span>{' '}
              <span className="text-zinc-400">=</span> {'{\n'}
              {'  '}
              <span className="text-zinc-400">handle:</span>{' '}
              <span className="text-amber-300">&quot;{config.username || 'RayBen445'}&quot;</span>
              {',\n'}
              {'  '}
              <span className="text-zinc-400">education:</span>{' '}
              <span className="text-amber-300">&quot;{config.education}&quot;</span>
              {',\n'}
              {'  '}
              <span className="text-zinc-400">languages:</span> [
              {languages.map((lang, i) => (
                <span key={lang}>
                  <span className="text-sky-300">&quot;{lang}&quot;</span>
                  {i < languages.length - 1 ? ', ' : ''}
                </span>
              ))}
              ]{',\n'}
              {'  '}
              <span className="text-zinc-400">focus:</span> {'[\n'}
              {focusItems.map((item, i) => (
                <span key={item}>
                  {'    '}
                  <span className="text-emerald-400">&quot;{item}&quot;</span>
                  {i < focusItems.length - 1 ? ',' : ''}
                  {'\n'}
                </span>
              ))}
              {'  ],\n'}
              {'  '}
              <span className="text-zinc-400">motto:</span>{' '}
              <span className="text-emerald-300">&quot;{config.motto}&quot;</span>
              {'\n};'}
            </code>
          </pre>
        ) : (
          <div className="space-y-4 text-zinc-200">
            <p>
              Being a <span className="text-sky-400 font-semibold">developer</span> is building
              across disciplines — economics, logic, and software.
            </p>
            <p>
              Fall in love with a practical <span className="text-amber-400 font-semibold">idea</span>,
              ship it with <span className="text-purple-400 font-semibold">clarity</span>,
              squash the <span className="text-red-400 font-semibold">bugs</span>, and iterate
              until <span className="text-emerald-400 font-semibold">it works</span>.
            </p>
            <p className="text-zinc-400 italic">
              {config.motto}
            </p>
          </div>
        )}
      </div>

      {/* Subtle Footer Meta */}
      <div className="px-4 py-2.5 border-t border-zinc-800/80 bg-[#0b0f17] flex items-center justify-between text-[11px] font-mono text-zinc-500">
        <span>TypeScript · UTF-8</span>
        <span>{config.readmePreset} preset</span>
      </div>
    </div>
  );
}
