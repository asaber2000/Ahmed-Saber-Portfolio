'use client';

import React, { useState } from 'react';
import { ArrowUp } from 'lucide-react';

// غيّر الدومين هنا فقط عندما تستقر على الدومين النهائي
const SITE_DOMAIN = 'ahmedsaber.dev/';

// خوارزمية Minimax لجعل اللعبة ذكية وصعبة الهزيمة
function evaluateWinner(squares: (string | null)[]): string | null {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];
  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return squares.includes(null) ? null : 'Tie';
}

function minimax(board: (string | null)[], depth: number, isMaximizing: boolean): number {
  const result = evaluateWinner(board);
  if (result === 'O') return 10 - depth;
  if (result === 'X') return depth - 10;
  if (result === 'Tie') return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = 'O';
        const score = minimax(board, depth + 1, false);
        board[i] = null;
        bestScore = Math.max(score, bestScore);
      }
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = 'X';
        const score = minimax(board, depth + 1, true);
        board[i] = null;
        bestScore = Math.min(score, bestScore);
      }
    }
    return bestScore;
  }
}

function getBestMove(board: (string | null)[]): number {
  let bestScore = -Infinity;
  let move = -1;
  for (let i = 0; i < 9; i++) {
    if (board[i] === null) {
      board[i] = 'O';
      const score = minimax(board, 0, false);
      board[i] = null;
      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  }
  return move;
}

export default function ArabicFooter() {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [isThinking, setIsThinking] = useState<boolean>(false);
  const [winner, setWinner] = useState<string | null>(null);

  const handleClick = (index: number) => {
    if (board[index] || winner || isThinking) return;

    const newBoard = [...board];
    newBoard[index] = 'X';
    setBoard(newBoard);

    const win = evaluateWinner(newBoard);
    if (win) {
      setWinner(win);
      return;
    }

    setIsThinking(true);
    setTimeout(() => {
      const bestMove = getBestMove([...newBoard]);
      if (bestMove !== -1) {
        newBoard[bestMove] = 'O';
        setBoard([...newBoard]);
        const nextWin = evaluateWinner(newBoard);
        if (nextWin) setWinner(nextWin);
      }
      setIsThinking(false);
    }, 300);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setIsThinking(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      dir="rtl"
      className="relative w-full bg-black text-white border-t border-zinc-900 pt-16 md:pt-20 pb-24 selection:bg-[#4f46e5] selection:text-white"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col md:flex-row justify-between items-center md:items-start gap-12">
        
        {/* العمود الأيمن: الهوية، روابط التواصل، وعداد الزوار (متوسّط على الموبايل) */}
        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-right space-y-5">
          
          {/* الشعار والدومين */}
          <div dir="ltr" className="flex items-center justify-center md:justify-end gap-2.5">
            <div className="relative w-4 h-4 shrink-0">
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-white rounded-[2px]" />
              <span className="absolute top-0 left-0 w-3 h-3 bg-[#4f46e5] rounded-[2px]" />
            </div>
            <span className="text-lg md:text-xl font-medium tracking-normal text-white">
              {SITE_DOMAIN}
            </span>
          </div>

          <p className="text-[13px] md:text-sm text-zinc-400 tracking-normal max-w-sm leading-relaxed">
            تحسين محركات البحث التقني (SEO)، والظهور في محركات الذكاء الاصطناعي (GEO)، وهندسة تطبيقات الويب الحديثة — بواسطة أحمد صابر.
          </p>

          {/* أيقونات التواصل الاجتماعي */}
          <div className="flex items-center justify-center md:justify-start gap-5 text-zinc-400 pt-1">
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/ahmedsaber-seo/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="حساب LinkedIn"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.66 1.66 0 1 0 0 3.32 1.66 1.66 0 0 0 0-3.32z" />
              </svg>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="حساب GitHub"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>

            {/* X / Twitter */}
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="حساب X"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            {/* Email */}
            <a
              href="mailto:contact@ahmedsaber.dev"
              className="hover:text-white transition-colors"
              aria-label="البريد الإلكتروني"
            >
              <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
          </div>

          {/* التقنيات وحقوق الملكية */}
          <div className="pt-2 text-xs md:text-[13px] text-zinc-500 tracking-normal">
            مبني بـ <span className="text-zinc-300">Next.js</span> و{' '}
            <span className="text-zinc-300">TypeScript</span> • © 2026 أحمد صابر
          </div>
          </div>

        {/* العمود الأيسر: لعبة X-O التفاعلية (متوسّطة على الموبايل) */}
        <div className="flex flex-col items-center md:items-end w-full md:w-auto">
          <div className="text-[13px] md:text-sm text-zinc-400 mb-4 tracking-normal flex items-center gap-2">
            <span>بالمناسبة، هل يمكنك الفوز عليّ؟ :)</span>
            {winner && (
              <button
                type="button"
                onClick={resetGame}
                className="text-xs font-medium text-[#4f46e5] hover:text-white underline underline-offset-4 transition-colors mr-1"
              >
                إعادة اللعب
              </button>
            )}
          </div>

          {/* شبكة لعبة X-O */}
          <div dir="ltr" className="relative w-44 h-44 grid grid-cols-3 grid-rows-3">
            <div className="absolute left-1/3 top-0 bottom-0 w-px bg-zinc-800 pointer-events-none" />
            <div className="absolute right-1/3 top-0 bottom-0 w-px bg-zinc-800 pointer-events-none" />
            <div className="absolute top-1/3 left-0 right-0 h-px bg-zinc-800 pointer-events-none" />
            <div className="absolute bottom-1/3 left-0 right-0 h-px bg-zinc-800 pointer-events-none" />

            {board.map((cell, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleClick(idx)}
                aria-label={`خانة ${idx + 1}`}
                className="w-full h-full flex items-center justify-center text-xl font-medium tracking-normal transition-colors hover:bg-zinc-950/60"
              >
                {cell === 'X' && <span className="text-[#4f46e5]">X</span>}
                {cell === 'O' && <span className="text-zinc-200">O</span>}
              </button>
            ))}
          </div>

          {winner && (
            <div className="mt-3 text-xs font-medium tracking-normal text-zinc-300">
              {winner === 'Tie'
                ? 'تعادل! جولة متكافئة 🤝'
                : winner === 'O'
                ? 'فزت أنا هذه المرة! جولة أخرى؟'
                : 'مذهل، لقد فزت عليّ!'}
            </div>
          )}
        </div>

      </div>

      {/* زر الصعود لأعلى الصفحة */}
      <button
        type="button"
        onClick={scrollToTop}
        className="fixed bottom-8 left-8 z-50 w-10 h-10 rounded-full bg-zinc-950 border border-zinc-800 hover:border-[#4f46e5] text-zinc-300 hover:text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 group"
        aria-label="العودة إلى الأعلى"
      >
        <ArrowUp className="w-4 h-4 text-zinc-400 group-hover:text-[#4f46e5] transition-colors" />
      </button>
    </footer>
  );
}