import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { AnswerRecord, Question } from '../types/quiz';

export const QUESTION_MS = 20000;
const TICK_MS = 50;

const DIFFICULTY_POINTS = { easy: 100, medium: 150, hard: 220 } as const;

export function comboMultiplier(streak: number): number {
  return 1 + Math.min(streak, 5) * 0.2;
}

/**
 * Helper untuk mengacak opsi jawaban & menyesuaikan index `answer` otomatis
 */
function shuffleQuestionOptions(q: Question): Question {
  // Simpan teks jawaban yang benar berdasarkan index asli
  const correctAnswerText = q.options[q.answer];

  // Duplikasi array opsi agar tidak mengubah data asli
  const shuffledOptions = [...q.options];

  // Fisher-Yates Shuffle Algorithm
  for (let i = shuffledOptions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledOptions[i], shuffledOptions[j]] = [shuffledOptions[j], shuffledOptions[i]];
  }

  // Cari posisi/index baru untuk teks jawaban benar setelah diacak
  const newAnswerIndex = shuffledOptions.indexOf(correctAnswerText);

  return {
    ...q,
    options: shuffledOptions,
    answer: newAnswerIndex
  };
}

interface QuizEngine {
  question: Question;
  index: number;
  total: number;
  msLeft: number;
  selected: number | null;
  revealed: boolean;
  score: number;
  streak: number;
  bestStreak: number;
  lastGain: number | null;
  records: AnswerRecord[];
  finished: boolean;
  choose: (option: number) => void;
  next: () => void;
}

export function useQuizEngine(initialQuestions: Question[]): QuizEngine {
  // Acak opsi jawaban untuk setiap soal saat hook pertama kali dipanggil / di-init
  const questions = useMemo(() => {
    return initialQuestions.map(shuffleQuestionOptions);
  }, [initialQuestions]);

  const [index, setIndex] = useState(0);
  const [msLeft, setMsLeft] = useState(QUESTION_MS);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [lastGain, setLastGain] = useState<number | null>(null);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [finished, setFinished] = useState(false);
  const msRef = useRef(QUESTION_MS);

  const question = questions[Math.min(index, questions.length - 1)];

  const settle = useCallback(
    (option: number | null, remaining: number) => {
      const correct = option !== null && option === question.answer;
      const multiplier = comboMultiplier(correct ? streak : 0);
      const base = correct ? DIFFICULTY_POINTS[question.difficulty] : 0;
      const timeBonus = correct ? Math.round((remaining / QUESTION_MS) * 100) : 0;
      const points = Math.round((base + timeBonus) * multiplier);

      setSelected(option);
      setRevealed(true);
      setLastGain(points);
      setScore((s) => s + points);
      setStreak((s) => {
        const nextStreak = correct ? s + 1 : 0;
        setBestStreak((b) => Math.max(b, nextStreak));
        return nextStreak;
      });
      setRecords((r) => [
        ...r,
        { questionId: question.id, selected: option, correct, msLeft: remaining, points }
      ]);
    },
    [question, streak]
  );

  useEffect(() => {
    if (revealed || finished) return;
    const id = window.setInterval(() => {
      msRef.current = Math.max(0, msRef.current - TICK_MS);
      setMsLeft(msRef.current);
      if (msRef.current === 0) {
        window.clearInterval(id);
        settle(null, 0);
      }
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [revealed, finished, settle]);

  const choose = useCallback(
    (option: number) => {
      if (revealed) return;
      settle(option, msRef.current);
    },
    [revealed, settle]
  );

  const next = useCallback(() => {
    if (index + 1 >= questions.length) {
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setRevealed(false);
    setLastGain(null);
    msRef.current = QUESTION_MS;
    setMsLeft(QUESTION_MS);
  }, [index, questions.length]);

  return useMemo(
    () => ({
      question,
      index,
      total: questions.length,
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
    }),
    [
      question,
      index,
      questions.length,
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
    ]
  );
}