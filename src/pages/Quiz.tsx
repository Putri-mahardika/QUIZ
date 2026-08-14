import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRightIcon, CornerDownLeftIcon, LightbulbIcon } from 'lucide-react';
import { AnswerOption } from '../components/AnswerOption';
import { CodeBlock } from '../components/CodeBlock';
import { QuizHud } from '../components/QuizHud';
import { useQuizEngine } from '../hooks/useQuizEngine';
import type { AnswerRecord, Deck, Question } from '../types/quiz';

const LABELS = ['1', '2', '3', '4'];
const EASE = [0.23, 1, 0.32, 1] as const;

interface QuizProps {
  deck: Deck;
  questions: Question[];
  onQuit: () => void;
  onFinish: (records: AnswerRecord[], score: number, bestStreak: number) => void;
}

export function Quiz({ deck, questions, onQuit, onFinish }: QuizProps) {
  const engine = useQuizEngine(questions);
  const {
    question,
    index,
    total,
    msLeft,
    selected,
    revealed,
    score,
    streak,
    bestStreak,
    lastGain,
    records,
    finished,
    choose,
    next
  } = engine;

  useEffect(() => {
    if (finished) onFinish(records, score, bestStreak);
  }, [finished, records, score, bestStreak, onFinish]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!revealed) {
        const num = Number(event.key);
        if (num >= 1 && num <= question.options.length) choose(num - 1);
        return;
      }
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        next();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [revealed, choose, next, question.options.length]);

  const wasCorrect = selected !== null && selected === question.answer;
  const timedOut = revealed && selected === null;

  return (
    <div className="flex min-h-full w-full flex-col bg-ink-800">
      <QuizHud
        deckName={deck.name}
        accent={deck.accent}
        index={index}
        total={total}
        score={score}
        streak={streak}
        msLeft={msLeft}
        urgent={!revealed && msLeft <= 5000}
        onQuit={onQuit} />
      

      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-8 sm:px-8 sm:py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE }}>
            
            <div className="flex items-baseline gap-3">
              <h1 className="text-lg font-semibold text-fg sm:text-xl">{question.prompt}</h1>
              <span className="ml-auto shrink-0 font-mono text-[10px] font-bold uppercase tracking-widest text-fg-faint">
                {question.difficulty}
              </span>
            </div>

            <div className="mt-4">
              <CodeBlock code={question.code} language={question.language} accent={deck.accent} />
            </div>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {question.options.map((option, i) =>
              <AnswerOption
                key={option}
                label={LABELS[i]}
                text={option}
                index={i}
                revealed={revealed}
                isSelected={selected === i}
                isAnswer={i === question.answer}
                accent={deck.accent}
                onSelect={() => choose(i)} />

              )}
            </div>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {revealed &&
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
            className={`mt-5 rounded-card border p-5 ${
            wasCorrect ? 'border-good/40 bg-good/[0.07]' : 'border-bad/40 bg-bad/[0.07]'}`
            }
            aria-live="polite">
            
              <div className="flex flex-wrap items-center gap-3">
                <span
                className={`font-mono text-sm font-bold uppercase tracking-wider ${
                wasCorrect ? 'text-good' : 'text-bad'}`
                }>
                
                  {wasCorrect ? 'Correct' : timedOut ? 'Time up' : 'Not quite'}
                </span>
                {lastGain !== null && lastGain > 0 &&
              <motion.span
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: EASE }}
                className="font-mono text-sm font-bold tabular-nums"
                style={{ color: deck.accent }}>
                
                    +{lastGain} pts
                  </motion.span>
              }
                <button
                type="button"
                onClick={next}
                className="ml-auto flex items-center gap-2 rounded-md bg-fg px-4 py-2 text-sm font-semibold text-ink-900 transition-[background-color,transform] duration-150 ease-snap hover:bg-white active:scale-[0.98]">
                
                  {index + 1 === total ? 'See results' : 'Next'}
                  {index + 1 === total ?
                <ArrowRightIcon className="h-4 w-4" aria-hidden /> :

                <CornerDownLeftIcon className="h-3.5 w-3.5" aria-hidden />
                }
                </button>
              </div>
              <p className="mt-3 flex gap-2.5 text-sm leading-relaxed text-fg-muted">
                <LightbulbIcon className="mt-0.5 h-4 w-4 shrink-0 text-fg-faint" aria-hidden />
                {question.explanation}
              </p>
            </motion.section>
          }
        </AnimatePresence>

        {!revealed &&
        <p className="mt-5 font-mono text-xs text-fg-faint">
            Press 1–{question.options.length} to answer
          </p>
        }
      </main>
    </div>);

}