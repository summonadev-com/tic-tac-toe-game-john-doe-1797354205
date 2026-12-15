import { useState } from 'react';

type Cell = 'X' | 'O' | null;

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function getWinner(board: Cell[]): { player: 'X' | 'O'; line: number[] } | null {
  for (const line of LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a] as 'X' | 'O', line };
    }
  }
  return null;
}

export function Game() {
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));
  const [xTurn, setXTurn] = useState<boolean>(true);
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });

  const result = getWinner(board);
  const draw = !result && board.every(Boolean);

  function play(i: number) {
    if (board[i] || result) return;
    const next = [...board];
    next[i] = xTurn ? 'X' : 'O';
    setBoard(next);
    const w = getWinner(next);
    if (w) setScores((s) => ({ ...s, [w.player]: s[w.player] + 1 }));
    else if (next.every(Boolean)) setScores((s) => ({ ...s, draws: s.draws + 1 }));
    setXTurn(!xTurn);
  }

  function reset() {
    setBoard(Array(9).fill(null));
    setXTurn(true);
  }

  const status = result
    ? `${result.player} wins! 🎉`
    : draw
      ? "It's a draw"
      : `${xTurn ? 'X' : 'O'}'s turn`;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-950 p-6 text-slate-100">
      <h1 className="text-4xl font-bold tracking-tight">Tic Tac Toe</h1>

      <div className="flex gap-3 text-sm">
        <div className="rounded-lg bg-sky-500/10 px-4 py-2 text-sky-300">X: {scores.X}</div>
        <div className="rounded-lg bg-slate-800 px-4 py-2 text-slate-300">Draws: {scores.draws}</div>
        <div className="rounded-lg bg-pink-500/10 px-4 py-2 text-pink-300">O: {scores.O}</div>
      </div>

      <p className="text-xl font-medium">{status}</p>

      <div className="grid grid-cols-3 gap-3">
        {board.map((cell, i) => {
          const winning = result?.line.includes(i);
          return (
            <button
              key={i}
              onClick={() => play(i)}
              className={`flex h-24 w-24 items-center justify-center rounded-xl text-5xl font-bold transition sm:h-28 sm:w-28 ${
                winning ? 'bg-emerald-500/30 ring-2 ring-emerald-400' : 'bg-slate-800 hover:bg-slate-700'
              } ${cell === 'X' ? 'text-sky-400' : 'text-pink-400'}`}
            >
              {cell}
            </button>
          );
        })}
      </div>

      <div className="flex gap-3">
        <button onClick={reset} className="rounded-lg bg-indigo-500 px-5 py-2 font-medium hover:bg-indigo-400">
          New game
        </button>
        <button
          onClick={() => {
            reset();
            setScores({ X: 0, O: 0, draws: 0 });
          }}
          className="rounded-lg bg-slate-800 px-5 py-2 font-medium hover:bg-slate-700"
        >
          Reset scores
        </button>
      </div>
    </main>
  );
}
