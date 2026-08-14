import React from 'react';
import { ArrowRightIcon, LayersIcon } from 'lucide-react';
import type { Deck } from '../types/quiz';

interface DeckCardProps {
  deck: Deck;
  count: number;
  featured?: boolean;
  onStart: () => void;
}

export function DeckCard({ deck, count, featured = false, onStart }: DeckCardProps) {
  return (
    <button
      type="button"
      onClick={onStart}
      className={`group relative flex w-full flex-col overflow-hidden rounded-card border border-line bg-ink-700 text-left transition-[border-color,background-color,transform] duration-200 ease-snap hover:-translate-y-0.5 hover:border-line-bright hover:bg-ink-600 ${
      featured ? 'p-7 sm:p-9' : 'p-5 sm:p-6'}`
      }>
      
      <span
        className="absolute inset-x-0 top-0 h-px opacity-70"
        style={{ backgroundColor: deck.accent }}
        aria-hidden />
      
      <span
        className="font-mono text-[11px] font-bold uppercase tracking-[0.18em]"
        style={{ color: deck.accent }}>
        
        {deck.kicker}
      </span>
      <h3
        className={`mt-2 font-semibold text-fg ${featured ? 'text-3xl sm:text-4xl' : 'text-xl'}`}>
        
        {deck.name}
      </h3>
      <p
        className={`mt-2 text-fg-muted ${featured ? 'max-w-md text-[15px] leading-relaxed' : 'text-sm leading-relaxed'}`}>
        
        {deck.tagline}
      </p>

      <div className="mt-auto flex items-center gap-4 pt-6">
        <span className="flex items-center gap-1.5 font-mono text-xs text-fg-faint">
          <LayersIcon className="h-3.5 w-3.5" aria-hidden />
          {count} questions
        </span>
        <span
          className="ml-auto flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider transition-transform duration-200 ease-snap group-hover:translate-x-0.5"
          style={{ color: deck.accent }}>
          
          Start run
          <ArrowRightIcon className="h-4 w-4" aria-hidden />
        </span>
      </div>
    </button>);

}