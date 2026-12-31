import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Download, RotateCcw, Save } from 'lucide-react';
import { marked } from 'marked';
import { generateReadmeMarkdown, type ReadmeProfileConfig } from '../data/readmeData';

marked.setOptions({
  gfm: true,
  breaks: false,
});

const ALLOWED_TAGS = new Set([
  'div', 'p', 'a', 'img', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'strong', 'b', 'em', 'i', 'ul', 'ol', 'li', 'hr',
  'table', 'thead', 'tbody', 'tr', 'th', 'td', 'code', 'pre',
  'blockquote', 'br', 'span',
]);

const ALLOWED_ATTRS = new Set(['href', 'src', 'alt', 'height', 'width', 'align', 'title']);

function sanitizeHtml(rawHtml: string): string {
  const doc = new DOMParser().parseFromString(rawHtml, 'text/html');

  const cleanNode = (node: Element) => {
    const children = Array.from(node.children);
    for (const child of children) {
      const tag = child.tagName.toLowerCase();
      if (!ALLOWED_TAGS.has(tag)) {
        child.remove();
        continue;
      }
      for (const attr of Array.from(child.attributes)) {
        const name = attr.name.toLowerCase();
        if (!ALLOWED_ATTRS.has(name)) {
          child.removeAttribute(attr.name);
          continue;
        }
        if (name === 'href' || name === 'src') {
          const val = attr.value.trim();
          if (!/^(https?:\/\/|mailto:|#)/i.test(val)) {
            child.removeAttribute(attr.name);
          }
        }
      }
      if (tag === 'a') {
        const href = child.getAttribute('href') || '';
        if (/^https?:\/\//i.test(href)) {
          child.setAttribute('target', '_blank');
          child.setAttribute('rel', 'noopener noreferrer');
        }
      }
      if (tag === 'img') {
        child.setAttribute('referrerpolicy', 'no-referrer');
      }
      cleanNode(child);
    }
  };

  cleanNode(doc.body);
  return doc.body.innerHTML;
}

interface ReadmeEditorViewProps {
  config: ReadmeProfileConfig;
}

export function ReadmeEditorView({ config }: ReadmeEditorViewProps) {
  const generatedMarkdown = useMemo(() => generateReadmeMarkdown(config), [config]);
  const [markdown, setMarkdown] = useState(generatedMarkdown);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [savedState, setSavedState] = useState<'idle' | 'saved' | 'error'>('idle');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    const loadRepoReadme = async () => {
      try {
        const res = await fetch('/api/readme');
        if (!res.ok) throw new Error('Failed to load README.md');
        const data = (await res.json()) as { content?: string };
        if (active && typeof data.content === 'string') {
          setMarkdown(data.content);
        }
      } catch {
        // Fallback to generatedMarkdown if API unavailable
      } finally {
        if (active) setIsLoading(false);
      }
    };
    void loadRepoReadme();
    return () => {
      active = false;
    };
  }, []);

  const renderedHtml = useMemo(() => {
    const parsed = marked.parse(markdown, { async: false });
    return typeof parsed === 'string' ? sanitizeHtml(parsed) : '';
  }, [markdown]);

  const handleSaveToRepo = async () => {
    setIsSaving(true);
    setSavedState('idle');
    try {
      const res = await fetch('/api/readme', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: markdown }),
      });
      if (!res.ok) throw new Error('Save failed');
      setSavedState('saved');
      window.setTimeout(() => setSavedState('idle'), 2200);
    } catch {
      setSavedState('error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleDownload = () => {
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'README.md';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800/80 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            README.md File &amp; Live GitHub Preview
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Editing the live <code className="font-mono text-zinc-300">README.md</code> in your repository—what shows on your GitHub profile.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setMarkdown(generatedMarkdown)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-900 transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Load Customizer Output</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-100 hover:bg-zinc-800 transition-colors whitespace-nowrap"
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
            onClick={handleDownload}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-100 hover:bg-zinc-800 transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download</span>
          </button>

          <button
            type="button"
            onClick={handleSaveToRepo}
            disabled={isSaving}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-sky-500 text-zinc-950 hover:bg-sky-400 disabled:opacity-60 transition-colors whitespace-nowrap"
          >
            {savedState === 'saved' ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Saved to README.md</span>
              </>
            ) : (
              <>
                <Save className="w-3.5 h-3.5" />
                <span>{isSaving ? 'Saving...' : 'Save to README.md'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {savedState === 'error' && (
        <div className="border border-red-500/40 bg-red-950/30 text-red-200 text-xs rounded-lg px-4 py-3">
          Unable to write directly to README.md. You can still copy or download the Markdown.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <div className="flex flex-col border border-zinc-800 bg-[#0d1117] rounded-xl overflow-hidden min-h-[660px]">
          <div className="px-4 py-2.5 border-b border-zinc-800 text-xs font-mono text-zinc-400 bg-zinc-900/40 flex items-center justify-between">
            <span>/README.md</span>
            <span>{isLoading ? 'Loading...' : `${markdown.length} chars`}</span>
          </div>
          <textarea
            aria-label="README Markdown source"
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            spellCheck={false}
            className="flex-1 w-full p-5 bg-[#0d1117] text-zinc-200 font-mono text-xs sm:text-sm leading-relaxed resize-none focus:outline-none"
          />
        </div>

        <div className="flex flex-col border border-zinc-800 bg-[#0d1117] rounded-xl overflow-hidden min-h-[660px]">
          <div className="px-4 py-2.5 border-b border-zinc-800 text-xs font-mono text-zinc-400 bg-zinc-900/40">
            GitHub Profile Render Preview
          </div>
          <article
            className="readme-preview p-6 sm:p-8 overflow-y-auto text-sm text-zinc-200 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: renderedHtml }}
          />
        </div>
      </div>
    </div>
  );
}
