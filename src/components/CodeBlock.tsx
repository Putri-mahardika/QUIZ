import React from 'react';
import { TOKEN_CLASS, tokenize } from '../utils/highlight';
import type { Language } from '../types/quiz';

interface CodeBlockProps {
  code: string;
  language: Language;
  accent: string;
}

const FILENAME: Record<Language, string> = {
  js: 'snippet.js',
  css: 'styles.css',
  bash: 'terminal'
};

export function CodeBlock({ code, language, accent }: CodeBlockProps) {
  const lines = code.split('\n');

  return (
    <figure className="overflow-hidden rounded-card border border-line bg-ink-900">
      <figcaption className="flex items-center gap-2 border-b border-line bg-ink-800 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-bad/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-js/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-good/70" />
        <span className="ml-2 font-mono text-xs text-fg-faint">{FILENAME[language]}</span>
        <span
          className="ml-auto font-mono text-[10px] font-bold uppercase tracking-widest"
          style={{ color: accent }}>
          
          {language}
        </span>
      </figcaption>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-7 sm:px-6 sm:text-sm">
        <code>
          {lines.map((line, i) =>
          <span key={i} className="grid grid-cols-[2ch_1fr] gap-4">
              <span className="select-none text-right text-fg-faint/60">{i + 1}</span>
              <span className="whitespace-pre-wrap break-words">
                {tokenize(line, language).map((token, j) =>
              <span key={j} className={TOKEN_CLASS[token.type]}>
                    {token.text}
                  </span>
              )}
              </span>
            </span>
          )}
        </code>
      </pre>
    </figure>);

}