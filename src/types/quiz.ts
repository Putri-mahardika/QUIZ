export type DeckId = 'js' | 'css' | 'git';

export type Language = 'js' | 'css' | 'bash';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Question {
  id: string;
  deck: DeckId;
  /** The question asked above the snippet, e.g. "What is logged?" */
  prompt: string;
  code: string;
  language: Language;
  options: string[];
  answer: number;
  explanation: string;
  difficulty: Difficulty;
}

export interface Deck {
  id: DeckId;
  name: string;
  kicker: string;
  tagline: string;
  accent: string;
  language: Language;
}

export interface AnswerRecord {
  questionId: string;
  selected: number | null;
  correct: boolean;
  msLeft: number;
  points: number;
}