import type { Language } from '../types/quiz';

export type TokenType = 'plain' | 'comment' | 'string' | 'keyword' | 'number' | 'fn' | 'punct' | 'selector' | 'prop' | 'flag';

export interface Token {
  text: string;
  type: TokenType;
}

const JS_KEYWORDS =
/\b(?:const|let|var|function|return|typeof|instanceof|new|class|extends|if|else|for|while|of|in|do|try|catch|finally|throw|await|async|null|undefined|true|false|this|NaN)\b/;
const BASH_KEYWORDS = /\b(?:git|npm|cd|echo|HEAD|origin|main|master)\b/;

const RULES: Record<Language, Array<{type: TokenType;re: RegExp;}>> = {
  js: [
  { type: 'comment', re: /\/\/[^\n]*|\/\*[\s\S]*?\*\// },
  { type: 'string', re: /'[^'\n]*'|"[^"\n]*"|`[^`]*`/ },
  { type: 'keyword', re: JS_KEYWORDS },
  { type: 'number', re: /\b\d+(?:\.\d+)?\b/ },
  { type: 'fn', re: /\b[A-Za-z_$][\w$]*(?=\()/ },
  { type: 'punct', re: /[=>{}()[\];:,.+\-*/!?&|]+/ }],

  css: [
  { type: 'comment', re: /\/\*[\s\S]*?\*\// },
  { type: 'string', re: /'[^'\n]*'|"[^"\n]*"/ },
  { type: 'selector', re: /^[^{\n]*(?=\s*\{)/m },
  { type: 'prop', re: /[a-z-]+(?=\s*:)/ },
  { type: 'number', re: /\b\d+(?:\.\d+)?(?:px|rem|em|%|s)?\b/ },
  { type: 'punct', re: /[{}();:,>+~*]+/ }],

  bash: [
  { type: 'comment', re: /#[^\n]*/ },
  { type: 'string', re: /'[^'\n]*'|"[^"\n]*"/ },
  { type: 'flag', re: /(?:^|\s)--?[\w-]+/ },
  { type: 'keyword', re: BASH_KEYWORDS },
  { type: 'number', re: /\b[0-9a-f]{7,}\b|\b\d+\b/ }]

};

export function tokenize(code: string, language: Language): Token[] {
  const rules = RULES[language];
  const combined = new RegExp(rules.map((r) => `(${r.re.source})`).join('|'), 'gm');
  const tokens: Token[] = [];
  let last = 0;
  let match: RegExpExecArray | null;

  while ((match = combined.exec(code)) !== null) {
    if (match[0] === '') {
      combined.lastIndex += 1;
      continue;
    }
    if (match.index > last) {
      tokens.push({ text: code.slice(last, match.index), type: 'plain' });
    }
    const groupIndex = match.slice(1).findIndex((g) => g !== undefined);
    tokens.push({ text: match[0], type: rules[groupIndex]?.type ?? 'plain' });
    last = match.index + match[0].length;
  }

  if (last < code.length) {
    tokens.push({ text: code.slice(last), type: 'plain' });
  }
  return tokens;
}

export const TOKEN_CLASS: Record<TokenType, string> = {
  plain: 'text-fg',
  comment: 'text-fg-faint italic',
  string: 'text-good',
  keyword: 'text-acid',
  number: 'text-css',
  fn: 'text-js',
  punct: 'text-fg-muted',
  selector: 'text-css',
  prop: 'text-acid',
  flag: 'text-git'
};