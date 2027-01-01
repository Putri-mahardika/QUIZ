import React from 'react';
import { motion } from 'framer-motion';
import { CheckIcon, FlameIcon, HomeIcon, RotateCcwIcon, XIcon } from 'lucide-react';
import type { AnswerRecord, Deck, Question } from '../types/quiz';

const EASE = [0.23, 1, 0.32, 1] as const;

interface ResultsProps {
  deck: Deck;
  questions: Question[];
  records: AnswerRecord[];
  score: number;
  bestStreak: number;
  isRecord: boolean;
  onReplay: () => void;
  onHome: () => void;
}

export function Results({
  deck,
  questions,
  records,
  score,
  bestStreak,
  isRecord,
  onReplay,
  onHome
}: ResultsProps) {
  const correct = records.filter((r) => r.correct).length;
  const accuracy = records.length ? Math.round((correct / records.length) * 100) : 0;
  const verdict =
  accuracy >= 85 ? 'Ship it.' : accuracy >= 60 ? 'Solid, with gaps.' : 'Worth another run.';

  return (
    <main className="grid-bg min-h-full w-full bg-ink-800">
      <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
        <motion.header
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.26, ease: EASE }}>
          
          <p
            className="font-mono text-[11px] font-bold uppercase tracking-[0.2em]"
            style={{ color: deck.accent }}>
            
            {deck.kicker} · run complete
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-fg sm:text-4xl">{verdict}</h1>

          <div className="mt-8 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-3">
            <div className="bg-ink-700 px-6 py-7">
              <p className="font-mono text-xs uppercase tracking-wider text-fg-faint">Score</p>
              <p
                className="mt-1 font-mono text-4xl font-bold tabular-nums"
                style={{ color: deck.accent }}>
                
                {score}
              </p>
              {isRecord &&
              <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-wider text-acid">
                  new personal best
                </p>
              }
            </div>
            <div className="bg-ink-700 px-6 py-7">
              <p className="font-mono text-xs uppercase tracking-wider text-fg-faint">Accuracy</p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-fg">{accuracy}%</p>
              <p className="mt-1 font-mono text-[11px] text-fg-faint">
                {correct} of {records.length} correct
              </p>
            </div>
            <div className="bg-ink-700 px-6 py-7">
              <p className="font-mono text-xs uppercase tracking-wider text-fg-faint">Best combo</p>
              <p className="mt-1 flex items-center gap-1.5 font-mono text-2xl font-bold tabular-nums text-fg">
                <FlameIcon className="h-5 w-5 text-git" aria-hidden />
                {bestStreak}
              </p>
              <p className="mt-1 font-mono text-[11px] text-fg-faint">in a row</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onReplay}
              className="flex items-center gap-2 rounded-md bg-fg px-5 py-2.5 text-sm font-semibold text-ink-900 transition-[background-color,transform] duration-150 ease-snap hover:bg-white active:scale-[0.98]">
              
              <RotateCcwIcon className="h-4 w-4" aria-hidden />
              Run it again
            </button>
            <button
              type="button"
              onClick={onHome}
              className="flex items-center gap-2 rounded-md border border-line px-5 py-2.5 text-sm font-semibold text-fg-muted transition-colors duration-150 ease-snap hover:border-line-bright hover:text-fg">
              
              <HomeIcon className="h-4 w-4" aria-hidden />
              Pick another deck
            </button>
          </div>
        </motion.header>

        <section className="mt-12">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-fg-faint">
            Review
          </h2>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {records.map((record, i) => {
              const question = questions.find((q) => q.id === record.questionId);
              if (!question) return null;
              return (
                <motion.li
                  key={record.questionId}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: EASE, delay: Math.min(i * 0.03, 0.24) }}
                  className="flex gap-4 py-4">
                  
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${
                    record.correct ? 'bg-good/15 text-good' : 'bg-bad/15 text-bad'}`
                    }>
                    
                    {record.correct ?
                    <CheckIcon className="h-3.5 w-3.5" aria-hidden /> :

                    <XIcon className="h-3.5 w-3.5" aria-hidden />
                    }
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-sm text-fg">
                      {question.code.split('\n')[0]}
                      {question.code.includes('\n') && <span className="text-fg-faint"> …</span>}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                      {question.explanation}
                    </p>
                    {!record.correct &&
                    <p className="mt-1.5 font-mono text-xs text-fg-faint">
                        answer:{' '}
                        <span className="text-good">{question.options[question.answer]}</span>
                        {record.selected !== null &&
                      <>
                            {' · you: '}
                            <span className="text-bad">{question.options[record.selected]}</span>
                          </>
                      }
                      </p>
                    }
                  </div>
                  <span className="shrink-0 font-mono text-xs tabular-nums text-fg-faint">
                    +{record.points}
                  </span>
                </motion.li>);

            })}
          </ul>
        </section>
      </div>
    </main>);

}