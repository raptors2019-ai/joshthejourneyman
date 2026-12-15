"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";

// Habits newsletter “One More Move, Then Let Go”, move 15. The replies are analysis.
const start = "r4rk1/ppp2p2/3p2qp/2b1p3/3nP2B/1P1P1N1P/1PP2PP1/R2QK2R";
const lines = [
  [
    [
      "c2",
      "c3",
      "c3",
      "I pushed the pawn to attack the knight. That gave Black time to strike.",
    ],
    [
      "g6",
      "g2",
      "Qxg2",
      "Black played Nxf3+ in my game. Here’s what I got away with. The queen could take g2.",
    ],
    [
      "c3",
      "d4",
      "cxd4",
      "If I take the knight now, the rook on h1 is still exposed.",
    ],
    [
      "g2",
      "h1",
      "Qxh1+",
      "Black takes my rook with check. That’s why the order matters.",
    ],
  ],
  [
    [
      "f3",
      "d4",
      "Nxd4",
      "Stockfish’s pick. Trade knights first so Black has to respond.",
    ],
    [
      "c5",
      "d4",
      "Bxd4",
      "The bishop takes back. Now the pawn push comes with a threat.",
    ],
    [
      "c2",
      "c3",
      "c3",
      "Same pawn push, better timing. The bishop on d4 needs to move.",
    ],
    [
      "d4",
      "b6",
      "Bb6",
      "The bishop retreats. My rook and g-pawn are still on the board.",
    ],
  ],
];

const pieces: Record<string, string> = {
  p: "M9 34Q9 29 15 25Q9 19 16 14A5 5 0 1 1 24 14Q31 19 25 25Q31 29 31 34Z",
  n: "M7 34Q8 29 19 20L18 16L10 23L5 20L9 12L15 9L15 4L21 8L25 6Q34 14 33 34Z M14 14h1",
  b: "M6 34L9 30L16 28Q6 21 14 13L20 6L26 13Q34 21 24 28L31 30L34 34Z M15 12L21 20 M14 27H26",
  r: "M7 34V30L11 27V16L7 13V6H13V10H17V6H23V10H27V6H33V13L29 16V27L33 30V34Z M11 16H29M11 27H29",
  q: "M8 33L10 28L5 11L14 20L12 8L20 18L20 5L21 18L28 8L26 20L35 11L30 28L32 33Z M10 28H30M10 24H30",
  k: "M20 4V14 M15 8H25 M10 34L11 26Q-1 10 14 14L20 18L26 14Q41 10 29 26L30 34Z M11 26Q20 23 29 26 M20 18V24M11 30H29",
};
const squares = Array.from(
  { length: 64 },
  (_, i) => "abcdefgh"[i % 8] + (8 - Math.floor(i / 8)),
);
const initial = start
  .replaceAll("/", "")
  .replace(/\d/g, (n) => ".".repeat(Number(n)))
  .split("");

export function NewsletterPuzzle() {
  const [choice, choose] = useState<number | null>(null);
  const [ply, seek] = useState(0);
  const line = lines[choice ?? 0];
  const board = [...initial];
  for (const [from, to] of line.slice(0, ply)) {
    board[squares.indexOf(to)] = board[squares.indexOf(from)];
    board[squares.indexOf(from)] = ".";
  }
  const last = line[ply - 1];
  function show(i: number | null) {
    choose(i);
    seek(i === null ? 0 : 1);
  }
  return (
    <div className="puzzlePanel">
      <div
        className="gameGrid"
        role="img"
        aria-label={
          last
            ? "Board after " + last[2]
            : "White to play. A black knight on d4 can be attacked with c3 or captured by the knight on f3. Black’s queen is on g6."
        }
      >
        {board.map((piece, i) => (
          <span
            key={i}
            className={last?.slice(0, 2).includes(squares[i]) ? "marked" : ""}
          >
            {piece !== "." && (
              <svg viewBox="0 0 40 40" aria-hidden="true">
                <path
                  d={pieces[piece.toLowerCase()]}
                  stroke="#17251f"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  fill={piece === piece.toLowerCase() ? "#17251f" : "#fffdf2"}
                />
              </svg>
            )}
            {i % 8 === 0 && <small>{squares[i][1]}</small>}
            {i >= 56 && <b>{squares[i][0]}</b>}
          </span>
        ))}
      </div>
      <div className="gameNotes">
        <strong>Habits / Move 15</strong>
        <h4>
          {choice === null
            ? "White to move"
            : choice === 0
              ? "My move"
              : "Best move"}
        </h4>
        <div className="gameChoices">
          {lines.map((moves, i) => (
            <button key={i} aria-pressed={choice === i} onClick={() => show(i)}>
              {moves[0][2]}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {last ? (
            <>
              <b>
                {15 + Math.floor((ply - 1) / 2)}
                {ply % 2 ? ". " : "… "}
                {last[2]}
              </b>{" "}
              {last[3]}
            </>
          ) : (
            "Attack the knight with a pawn or take it now? Choose a move to compare it with mine."
          )}
        </div>
        <div className="gameNav">
          <button
            aria-label="Reset puzzle"
            onClick={() => show(null)}
            disabled={choice === null}
          >
            <RotateCcw />
          </button>
          <button
            aria-label="Previous move"
            disabled={!ply}
            onClick={() => seek(ply - 1)}
          >
            <ChevronLeft />
          </button>
          <span>{ply} / 4</span>
          <button
            aria-label="Next move"
            disabled={choice === null || ply === 4}
            onClick={() => seek(ply + 1)}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
}
