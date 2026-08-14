<div align="center">

  # ⚡ DevQuiz

  **Read the snippet. Call the output.**

  An interactive, timed flashcard quiz app designed for developers to test their knowledge on JavaScript core mechanics, CSS specificity, and essential Git commands.

  [![React](https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react)](https://reactjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
  [![Framer Motion](https://img.shields.io/badge/Framer_Motion-10.0-black?style=flat-square&logo=framer)](https://www.framer.com/motion/)

</div>

---

## 🚀 Overview

**DevQuiz** is built to train speed and precision on concepts that usually break during code reviews: coercion, closure, event loop, CSS combinators, and tricky Git commands. 

The application features a sleek dark-mode UI inspired by modern developer platforms, smooth micro-interactions, and a full-featured quiz engine with timer-based scoring.

---

## ✨ Features

* **⏱️ Precision Timer (20s):** Dynamic countdown per question with a smooth progress indicator. Answering faster yields a higher time bonus!
* **🔥 Combo Multiplier System:** Stacks consecutive correct answers to boost score multipliers up to **x2**.
* **🔀 Auto-Shuffled Options:** Built-in Fisher-Yates shuffle algorithm ensures option positions are randomized every session without mutating source data.
* **💾 LocalStorage Persistence:** Track personal best runs seamlessly on the client side without needing a backend server.
* **🔍 Detailed Run Review:** Comprehensive post-quiz breakdown showing speed, accuracy percentage, total points, and code explanations.
* **⌨️ Keyboard Accessible:** Navigate and answer questions seamlessly using numeric key shortcuts (`1-4`) and `Enter`.

---

## 🛠️ Tech Stack

* **Framework:** [React](https://reactjs.org/)
* **Language:** [TypeScript](https://www.typescriptlang.org/)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/)
* **Animations:** [Framer Motion](https://www.framer.com/motion/)
* **Icons:** [Lucide React](https://lucide.dev/)
* **Build Tool:** [Vite](https://vitejs.dev/)

---

## 📁 Project Structure

```text
devquiz/
├── src/
│   ├── components/      # Modular UI components (AnswerOption, CodeBlock, QuizHud, etc.)
│   ├── data/            # Quiz bank questions & deck configurations
│   ├── hooks/           # Custom React hooks (useQuizEngine)
│   ├── pages/           # Views (Home, Quiz, Results)
│   ├── types/           # TypeScript interfaces & type definitions
│   ├── App.tsx          # Main application wrapper & state orchestrator
│   └── main.tsx         # Entry point
```
📜 Learnings & Core Concepts
Building this app helped reinforce several key JavaScript and React fundamentals:
Custom Hooks & Engine Pattern: Encapsulating timer intervals (setInterval), score calculation, and state tracking inside useQuizEngine.
State Immutability & Memoization: Optimizing re-renders using useMemo and useCallback.
Fisher-Yates Shuffle: Safely randomizing question choices and re-indexing the correct answer on the fly.
Client-side Storage: Efficient lazy initialization of localStorage for high-score tracking.