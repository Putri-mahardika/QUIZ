import React from 'react';
import { motion } from 'framer-motion';
import { FlameIcon, TerminalIcon, TimerIcon, TrophyIcon } from 'lucide-react';
import { DeckCard } from '../components/DeckCard';
import { decks, getDeckQuestions } from '../data/questions';
import type { DeckId } from '../types/quiz';

interface HomeProps {
  onStart: (deckId: DeckId) => void;
  bestScore: number;
}

const RULES = [
{ icon: TimerIcon, label: '20s per question', detail: 'answer fast for a time bonus' },
{ icon: FlameIcon, label: 'Combo up to x2', detail: 'every correct answer stacks' },
{ icon: TrophyIcon, label: 'Harder = richer', detail: 'hard snippets pay 220 base' }];


export function Home({ onStart, bestScore }: HomeProps) {
  const [featured, ...rest] = decks;

  return (
    <main className="grid-bg min-h-full w-full bg-ink-800">
      <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}>
          
          <div className="flex items-center gap-2.5">
            <TerminalIcon className="h-4 w-4 text-acid" aria-hidden />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-acid">
              devquiz
            </span>
            {bestScore > 0 &&
            <span className="ml-auto font-mono text-xs text-fg-faint">
                best run <span className="font-bold text-fg">{bestScore}</span> pts
              </span>
            }
          </div>

          <h1 className="mt-6 max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight text-fg sm:text-6xl">
            Read the snippet.
            <br />
            <span className="text-fg-faint">Call the output.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-fg-muted sm:text-base">
            Timed flashcard runs on the things that actually break in review: JavaScript
            evaluation, CSS specificity, and Git commands you only half remember.
          </p>
        </motion.div>

        <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-3 border-y border-line py-4">
          {RULES.map(({ icon: Icon, label, detail }) =>
          <li key={label} className="flex items-center gap-2.5">
              <Icon className="h-4 w-4 text-fg-faint" aria-hidden />
              <span className="text-sm font-medium text-fg">{label}</span>
              <span className="font-mono text-xs text-fg-faint">{detail}</span>
            </li>
          )}
        </ul>

        <div className="mt-10 grid gap-4 lg:grid-cols-[1.35fr_1fr]">
          <DeckCard
            deck={featured}
            count={getDeckQuestions(featured.id).length}
            featured
            onStart={() => onStart(featured.id)} />
          
          <div className="grid gap-4">
            {rest.map((deck) =>
            <DeckCard
              key={deck.id}
              deck={deck}
              count={getDeckQuestions(deck.id).length}
              onStart={() => onStart(deck.id)} />

            )}
          </div>
        </div>
      </div>
    </main>);

}