import type { Deck, Question } from '../types/quiz';

export const decks: Deck[] = [
  {
    id: 'js',
    name: 'Guess the Output',
    kicker: 'JavaScript core',
    tagline: 'Coercion, hoisting, closures, the event loop. Read the snippet, call the console.',
    accent: '#F0DB4F',
    language: 'js'
  },
  {
    id: 'css',
    name: 'Selector Hunt',
    kicker: 'CSS selectors',
    tagline: 'Specificity duels and combinators. Decide which element actually gets painted.',
    accent: '#4FC3F7',
    language: 'css'
  },
  {
    id: 'git',
    name: 'Command Recall',
    kicker: 'Git commands',
    tagline: 'Rebases, resets, stashes. Know what the command does before you run it.',
    accent: '#F97045',
    language: 'bash'
  }
];

export const questions: Question[] = [
  // ---------- JavaScript ----------
  {
    id: 'js-1',
    deck: 'js',
    prompt: 'What is logged?',
    code: `console.log(typeof NaN);`,
    language: 'js',
    options: ['"NaN"', '"number"', '"undefined"', '"object"'],
    answer: 1, // "number"
    explanation: 'NaN is a value of the Number type, so typeof NaN evaluates to "number".',
    difficulty: 'easy'
  },
  {
    id: 'js-2',
    deck: 'js',
    prompt: 'What is logged?',
    code: `console.log([] + {});`,
    language: 'js',
    options: ['"{}"', '0', '"[object Object]"', 'TypeError'],
    answer: 2, // "[object Object]"
    explanation:
      '[] stringifies to "" and {} stringifies to "[object Object]", so the concatenation is "[object Object]".',
    difficulty: 'medium'
  },
  {
    id: 'js-3',
    deck: 'js',
    prompt: 'In what order do the logs appear?',
    code: `setTimeout(() => console.log('A'), 0);
Promise.resolve().then(() => console.log('B'));
console.log('C');`,
    language: 'js',
    options: ['C, A, B', 'C, B, A', 'A, B, C', 'B, C, A'],
    answer: 1, // C, B, A
    explanation:
      'Sync code runs first (C), then the microtask queue (B), and macrotasks like setTimeout run last (A).',
    difficulty: 'medium'
  },
  {
    id: 'js-4',
    deck: 'js',
    prompt: 'What is logged?',
    code: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}`,
    language: 'js',
    options: ['0 1 2', '2 2 2', 'undefined x3', '3 3 3'],
    answer: 3, // 3 3 3
    explanation: 'var is function-scoped, so all three callbacks close over the same i, which is 3 when they run.',
    difficulty: 'easy'
  },
  {
    id: 'js-5',
    deck: 'js',
    prompt: 'What is logged?',
    code: `const a = [1, 2, 3];
const b = a;
b.push(4);
console.log(a.length);`,
    language: 'js',
    options: ['3', '4', '1', 'TypeError'],
    answer: 1, // 4
    explanation: 'Arrays are reference values — a and b point at the same array, so pushing through b mutates a.',
    difficulty: 'easy'
  },
  {
    id: 'js-6',
    deck: 'js',
    prompt: 'What is logged?',
    code: `console.log(0.1 + 0.2 === 0.3);`,
    language: 'js',
    options: ['false', 'true', 'NaN', 'RangeError'],
    answer: 0, // false
    explanation: 'IEEE-754 floats make 0.1 + 0.2 equal 0.30000000000000004, so the strict comparison is false.',
    difficulty: 'easy'
  },
  {
    id: 'js-7',
    deck: 'js',
    prompt: 'What is logged?',
    code: `console.log(x);
let x = 5;`,
    language: 'js',
    options: ['undefined', '5', 'ReferenceError', 'null'],
    answer: 2, // ReferenceError
    explanation:
      'let declarations are hoisted but stay in the temporal dead zone, so reading x before init throws a ReferenceError.',
    difficulty: 'medium'
  },
  {
    id: 'js-8',
    deck: 'js',
    prompt: 'What is logged?',
    code: `const nums = ['10', '10', '10'];
console.log(nums.map(parseInt));`,
    language: 'js',
    options: ['[10, 10, 10]', '[10, NaN, 2]', '[10, 1, 0]', '[NaN, NaN, NaN]'],
    answer: 1, // [10, NaN, 2]
    explanation:
      'map passes the index as parseInt’s radix: radix 0 → 10, radix 1 is invalid → NaN, radix 2 → binary 10 → 2.',
    difficulty: 'hard'
  },

  // ---------- CSS ----------
  {
    id: 'css-1',
    deck: 'css',
    prompt: 'Which colour wins on <p class="note" id="lead">?',
    code: `#lead { color: red; }
p.note { color: blue; }`,
    language: 'css',
    options: ['blue', 'inherited', 'red', 'invalid'],
    answer: 2, // red
    explanation: 'An ID (1,0,0) outweighs an element + class (0,1,1), so #lead wins regardless of source order.',
    difficulty: 'easy'
  },
  {
    id: 'css-2',
    deck: 'css',
    prompt: 'What does this selector match?',
    code: `ul > li + li { font-weight: 700; }`,
    language: 'css',
    options: [
      'Every li inside a ul',
      'Every li except the first child of a ul',
      'Only the first li of a ul',
      'Every sibling after a ul'
    ],
    answer: 1, // Every li except the first child of a ul
    explanation: '> limits to direct children and + requires an immediately preceding li, so the first item is skipped.',
    difficulty: 'medium'
  },
  {
    id: 'css-3',
    deck: 'css',
    prompt: 'Which elements get the border?',
    code: `div:not(.card) span { border: 1px solid; }`,
    language: 'css',
    options: [
      'span with class card',
      'div without .card only',
      'span inside any div lacking .card',
      'Every span on the page'
    ],
    answer: 2, // span inside any div lacking .card
    explanation: ':not(.card) filters the div, and the descendant combinator then targets spans inside those divs.',
    difficulty: 'medium'
  },
  {
    id: 'css-4',
    deck: 'css',
    prompt: 'What does :nth-child(2n + 1) select?',
    code: `tr:nth-child(2n + 1) { background: #eee; }`,
    language: 'css',
    options: ['Even rows (2, 4, 6…)', 'The 2nd row only', 'Odd rows (1, 3, 5…)', 'Every row after the 1st'],
    answer: 2, // Odd rows (1, 3, 5…)
    explanation: 'With n starting at 0, 2n + 1 yields 1, 3, 5 … — the odd-numbered children.',
    difficulty: 'easy'
  },
  {
    id: 'css-5',
    deck: 'css',
    prompt: 'Which declaration applies to the button?',
    code: `.btn { color: teal !important; }
#save.btn { color: black; }`,
    language: 'css',
    options: ['black', 'teal', 'browser default', 'both, cascading'],
    answer: 1, // teal
    explanation: '!important beats specificity in the cascade, so the teal declaration applies.',
    difficulty: 'easy'
  },
  {
    id: 'css-6',
    deck: 'css',
    prompt: 'What does this attribute selector match?',
    code: `a[href^="https"][target="_blank"] { color: green; }`,
    language: 'css',
    options: [
      'Any link containing https',
      'Links with either attribute',
      'Links ending in https',
      'Links starting with https that open in a new tab'
    ],
    answer: 3, // Links starting with https that open in a new tab
    explanation: '^= matches a prefix, and chained attribute selectors require both conditions on the same element.',
    difficulty: 'medium'
  },
  {
    id: 'css-7',
    deck: 'css',
    prompt: 'Which paragraph turns orange?',
    code: `h2 ~ p { color: orange; }`,
    language: 'css',
    options: [
      'Only the p directly after the h2',
      'Every p that follows an h2 in the same parent',
      'Every p inside an h2',
      'The p before the h2'
    ],
    answer: 1, // Every p that follows an h2 in the same parent
    explanation: '~ is the general sibling combinator: all later siblings matching p, not just the adjacent one.',
    difficulty: 'easy'
  },
  {
    id: 'css-8',
    deck: 'css',
    prompt: 'What is the specificity of this selector?',
    code: `nav ul li a.active:hover`,
    language: 'css',
    options: ['0, 1, 4', '1, 2, 3', '0, 2, 4', '0, 4, 2'],
    answer: 2, // 0, 2, 4
    explanation: 'Two class-level items (.active and :hover) and four element names → specificity 0,2,4.',
    difficulty: 'hard'
  },

  // ---------- Git ----------
  {
    id: 'git-1',
    deck: 'git',
    prompt: 'What does this command do?',
    code: `git reset --soft HEAD~1`,
    language: 'bash',
    options: [
      'Deletes the last commit and its changes',
      'Undoes the last commit, keeping changes staged',
      'Reverts the last commit with a new commit',
      'Renames the last commit'
    ],
    answer: 1, // Undoes the last commit, keeping changes staged
    explanation: '--soft moves the branch pointer back one commit while leaving the index and working tree untouched.',
    difficulty: 'medium'
  },
  {
    id: 'git-2',
    deck: 'git',
    prompt: 'Which command safely undoes a pushed commit?',
    code: `# choose the safe option for shared branches`,
    language: 'bash',
    options: ['git reset --hard <sha>', 'git commit --amend', 'git revert <sha>', 'git checkout <sha>'],
    answer: 2, // git revert <sha>
    explanation: 'revert adds an inverse commit, so shared history stays intact — reset --hard rewrites it.',
    difficulty: 'easy'
  },
  {
    id: 'git-3',
    deck: 'git',
    prompt: 'What does this command do?',
    code: `git stash pop`,
    language: 'bash',
    options: [
      'Reapplies the latest stash and keeps it',
      'Deletes every stash entry',
      'Lists all stash entries',
      'Reapplies the latest stash and removes it from the list'
    ],
    answer: 3, // Reapplies the latest stash and removes it from the list
    explanation: 'pop applies and drops the entry; use git stash apply when you want to keep it in the list.',
    difficulty: 'easy'
  },
  {
    id: 'git-4',
    deck: 'git',
    prompt: 'What is the result?',
    code: `git rebase -i HEAD~3`,
    language: 'bash',
    options: [
      'Opens an editor to reorder, squash, or edit the last 3 commits',
      'Merges the last 3 commits into main',
      'Reverts the last 3 commits',
      'Pushes the last 3 commits'
    ],
    answer: 0, // Opens an editor to reorder...
    explanation: 'Interactive rebase replays those commits and lets you pick/squash/reword each one.',
    difficulty: 'medium'
  },
  {
    id: 'git-5',
    deck: 'git',
    prompt: 'What does this command show?',
    code: `git diff --staged`,
    language: 'bash',
    options: [
      'Unstaged working-tree changes',
      'Changes staged for the next commit',
      'Differences between two branches',
      'The last commit message'
    ],
    answer: 1, // Changes staged for the next commit
    explanation: '--staged (a.k.a. --cached) compares the index against HEAD, i.e. what is about to be committed.',
    difficulty: 'easy'
  },
  {
    id: 'git-6',
    deck: 'git',
    prompt: 'Which command recovers a deleted branch?',
    code: `# the branch was deleted locally; its commits are unreachable`,
    language: 'bash',
    options: ['git fsck --lost', 'git pull --all', 'git reflog', 'git branch -a'],
    answer: 2, // git reflog
    explanation: 'reflog lists where HEAD has been, so you can find the lost SHA and branch from it again.',
    difficulty: 'hard'
  },
  {
    id: 'git-7',
    deck: 'git',
    prompt: 'What does this command do?',
    code: `git cherry-pick a1b2c3d`,
    language: 'bash',
    options: [
      'Merges the whole source branch in',
      'Applies that single commit onto the current branch',
      'Moves the commit out of its branch',
      'Reverts that commit'
    ],
    answer: 1, // Applies that single commit onto the current branch
    explanation: 'cherry-pick copies one commit’s changes as a new commit on top of your current branch.',
    difficulty: 'easy'
  },
  {
    id: 'git-8',
    deck: 'git',
    prompt: 'What is the difference here?',
    code: `git fetch origin main`,
    language: 'bash',
    options: [
      'Downloads and merges into your branch',
      'Pushes your branch to origin',
      'Downloads refs without touching your working branch',
      'Rebases your branch onto origin/main'
    ],
    answer: 2, // Downloads refs without touching your working branch
    explanation: 'fetch only updates remote-tracking refs; pull is fetch plus a merge or rebase.',
    difficulty: 'medium'
  }
];

export function getDeckQuestions(deckId: string): Question[] {
  return questions.filter((q) => q.deck === deckId);
}