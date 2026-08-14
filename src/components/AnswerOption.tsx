import React from 'react';
import { CheckIcon, XIcon } from 'lucide-react';

interface AnswerOptionProps {
  label: string;
  text: string;
  index: number;
  revealed: boolean;
  isSelected: boolean;
  isAnswer: boolean;
  accent: string;
  onSelect: () => void;
}

export function AnswerOption({
  label,
  text,
  revealed,
  isSelected,
  isAnswer,
  accent,
  onSelect
}: AnswerOptionProps) {
  const showCorrect = revealed && isAnswer;
  const showWrong = revealed && isSelected && !isAnswer;

  const tone = showCorrect ?
  'border-good/60 bg-good/10' :
  showWrong ?
  'border-bad/60 bg-bad/10' :
  revealed ?
  'border-line bg-ink-700/40 opacity-55' :
  'border-line bg-ink-700 hover:border-line-bright hover:bg-ink-600';

  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={revealed}
      aria-pressed={isSelected}
      className={`group flex w-full items-center gap-4 rounded-card border px-4 py-3.5 text-left transition-[background-color,border-color,opacity,transform] duration-150 ease-snap disabled:cursor-default ${tone} ${
      revealed ? '' : 'active:scale-[0.995]'}`
      }>
      
      <span
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-line-bright bg-ink-900 font-mono text-xs font-bold text-fg-muted transition-colors duration-150 ease-snap group-hover:enabled:text-fg"
        style={showCorrect || isSelected ? { color: accent, borderColor: accent } : undefined}>
        
        {label}
      </span>
      <span className="flex-1 font-mono text-sm text-fg sm:text-[15px]">{text}</span>
      {showCorrect && <CheckIcon className="h-5 w-5 shrink-0 text-good" aria-hidden />}
      {showWrong && <XIcon className="h-5 w-5 shrink-0 text-bad" aria-hidden />}
    </button>);

}