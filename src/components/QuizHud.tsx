import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FlameIcon, TimerIcon, XIcon } from 'lucide-react';
import { comboMultiplier, QUESTION_MS } from '../hooks/useQuizEngine';

interface QuizHudProps {
  deckName: string;
  accent: string;
  index: number;
  total: number;
  score: number;
  streak: number;
  msLeft: number;
  urgent: boolean;
  onQuit: () => void;
}

export function QuizHud({
  deckName,
  accent,
  index,
  total,
  score,
  streak,
  msLeft,
  urgent,
  onQuit
}: QuizHudProps) {
  const seconds = Math.ceil(msLeft / 1000);
  const progress = (index + 1) / total * 100;
  const multiplier = comboMultiplier(streak);

  return (
    <header className="border-b border-line bg-ink-800/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center gap-4 px-5 py-3.5 sm:px-8">
        <button
          type="button"
          onClick={onQuit}
          className="flex h-8 w-8 items-center justify-center rounded-md border border-line text-fg-muted transition-colors duration-150 ease-snap hover:border-line-bright hover:text-fg"
          aria-label="Quit run">
          
          <XIcon className="h-4 w-4" aria-hidden />
        </button>

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-fg">{deckName}</p>
          <p className="font-mono text-xs text-fg-faint">
            {index + 1} / {total}
          </p>
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <AnimatePresence>
            {streak >= 2 &&
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
              className="flex items-center gap-1.5 rounded-full border border-git/40 bg-git/10 px-2.5 py-1">
              
                <FlameIcon className="h-3.5 w-3.5 text-git" aria-hidden />
                <span className="font-mono text-xs font-bold text-git">
                  x{multiplier.toFixed(1)}
                </span>
              </motion.div>
            }
          </AnimatePresence>

          <div className="hidden items-center gap-1.5 sm:flex">
            <span className="font-mono text-xs uppercase tracking-wider text-fg-faint">pts</span>
            <span className="font-mono text-base font-bold tabular-nums" style={{ color: accent }}>
              {score}
            </span>
          </div>

          <div
            className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-sm font-bold tabular-nums transition-colors duration-150 ease-snap ${
            urgent ? 'border-bad/60 bg-bad/10 text-bad' : 'border-line bg-ink-900 text-fg-muted'}`
            }
            role="timer"
            aria-live="off">
            
            <TimerIcon className="h-3.5 w-3.5" aria-hidden />
            {seconds}s
          </div>
        </div>
      </div>

      <div className="relative h-[3px] w-full bg-ink-600">
        <motion.div
          className="absolute inset-y-0 left-0"
          style={{ backgroundColor: accent }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }} />
        
        <div
          className={`absolute inset-y-0 right-0 ${urgent ? 'bg-bad' : 'bg-line-bright'}`}
          style={{ width: `${100 - msLeft / QUESTION_MS * 100}%`, opacity: 0.5 }} />
        
      </div>
    </header>);

}