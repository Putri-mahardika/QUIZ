import React, { useCallback, useState } from 'react';
import { Home } from './pages/Home';
import { Quiz } from './pages/Quiz';
import { Results } from './pages/Results';
import { decks, getDeckQuestions } from './data/questions';
import type { AnswerRecord, DeckId } from './types/quiz';

type Screen = 'home' | 'quiz' | 'results';

interface RunResult {
  records: AnswerRecord[];
  score: number;
  bestStreak: number;
  isRecord: boolean;
}

export function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [deckId, setDeckId] = useState<DeckId>('js');
  const [runKey, setRunKey] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [result, setResult] = useState<RunResult | null>(null);

  const deck = decks.find((d) => d.id === deckId) ?? decks[0];
  const deckQuestions = getDeckQuestions(deckId);

  const startDeck = useCallback((id: DeckId) => {
    setDeckId(id);
    setResult(null);
    setRunKey((k) => k + 1);
    setScreen('quiz');
  }, []);

  const handleFinish = useCallback(
    (records: AnswerRecord[], score: number, bestStreak: number) => {
      const isRecord = score > bestScore;
      if (isRecord) setBestScore(score);
      setResult({ records, score, bestStreak, isRecord });
      setScreen('results');
    },
    [bestScore]
  );

  if (screen === 'quiz') {
    return (
      <Quiz
        key={runKey}
        deck={deck}
        questions={deckQuestions}
        onQuit={() => setScreen('home')}
        onFinish={handleFinish} />);


  }

  if (screen === 'results' && result) {
    return (
      <Results
        deck={deck}
        questions={deckQuestions}
        records={result.records}
        score={result.score}
        bestStreak={result.bestStreak}
        isRecord={result.isRecord}
        onReplay={() => startDeck(deckId)}
        onHome={() => setScreen('home')} />);


  }

  return <Home onStart={startDeck} bestScore={bestScore} />;
}