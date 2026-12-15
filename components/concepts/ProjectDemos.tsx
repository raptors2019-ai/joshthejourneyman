"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { useAutoplay } from "./use-autoplay";

const STEP_MS = 3600;

// Arrow roles and colours match the lesson boards in Habits.
type Role = "best" | "played" | "threat" | "actual" | "idea";
const roles: Record<Role, { label: string; color: string }> = {
  best: { label: "My best move", color: "#81b64c" },
  played: { label: "What I played", color: "#f0961e" },
  threat: { label: "Their best move", color: "#e04848" },
  actual: { label: "What they played", color: "#965ac8" },
  idea: { label: "The idea", color: "#f0c828" },
};
interface Arrow {
  role: Role;
  from: string;
  to: string;
  text: string;
}
interface Move {
  from: string;
  to: string;
  san: string;
  text: string;
  /** Stockfish 18 at depth 20, from White’s side. */
  score: number;
  /** What to look at next from this position. */
  arrows: Arrow[];
}

// Habits newsletter “One More Move, Then Let Go”, move 15. The replies are analysis.
const start = "r4rk1/ppp2p2/3p2qp/2b1p3/3nP2B/1P1P1N1P/1PP2PP1/R2QK2R";
const startScore = 1.5;
const startArrows: Arrow[] = [
  { role: "best", from: "f3", to: "d4", text: "Nxd4" },
  { role: "played", from: "c2", to: "c3", text: "c3" },
];
const lines: { name: string; moves: Move[] }[] = [
  {
    name: "What I played",
    moves: [
      {
        from: "c2",
        to: "c3",
        san: "c3",
        score: -2.2,
        text: "I pushed the pawn to attack the knight. But it gives Black a free move, and their queen is looking at g2.",
        arrows: [
          { role: "threat", from: "g6", to: "g2", text: "Qxg2" },
          { role: "actual", from: "d4", to: "f3", text: "Nxf3+" },
          { role: "idea", from: "c3", to: "d4", text: "hit the knight" },
        ],
      },
      {
        from: "g6",
        to: "g2",
        san: "Qxg2",
        score: -2.5,
        text: "Black played Nxf3+ in my game, so I got away with it. This is what I missed. Now the rook on h1 is in trouble.",
        arrows: [
          { role: "best", from: "c3", to: "d4", text: "cxd4" },
          { role: "idea", from: "g2", to: "h1", text: "win the rook" },
        ],
      },
      {
        from: "c3",
        to: "d4",
        san: "cxd4",
        score: -2.2,
        text: "I can take the knight, but the rook on h1 is still hanging.",
        arrows: [{ role: "threat", from: "g2", to: "h1", text: "Qxh1+" }],
      },
      {
        from: "g2",
        to: "h1",
        san: "Qxh1+",
        score: -2.3,
        text: "Black takes my rook with check. That’s why the order matters.",
        arrows: [],
      },
    ],
  },
  {
    name: "Best move",
    moves: [
      {
        from: "f3",
        to: "d4",
        san: "Nxd4",
        score: 1.5,
        text: "Stockfish’s pick. Trade knights first, so Black has to spend a move taking back.",
        arrows: [{ role: "threat", from: "c5", to: "d4", text: "Bxd4" }],
      },
      {
        from: "c5",
        to: "d4",
        san: "Bxd4",
        score: 1.5,
        text: "The bishop takes back. Now the same pawn push comes with a threat.",
        arrows: [{ role: "best", from: "c2", to: "c3", text: "c3" }],
      },
      {
        from: "c2",
        to: "c3",
        san: "c3",
        score: 1.5,
        text: "Same pawn push, better timing. The bishop has to move, so the queen has no time for g2.",
        arrows: [
          { role: "threat", from: "d4", to: "b6", text: "Bb6" },
          { role: "idea", from: "c3", to: "d4", text: "hit the bishop" },
        ],
      },
      {
        from: "d4",
        to: "b6",
        san: "Bb6",
        score: 1.5,
        text: "The bishop retreats. My rook and g-pawn are still on the board.",
        arrows: [],
      },
    ],
  },
];
const PLIES = 4;
/** Frame 0 is the position itself, then four moves for each line. */
const FRAMES = 1 + lines.length * PLIES;

const shapes: Record<string, string> = {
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
const pieces = start
  .replaceAll("/", "")
  .replace(/\d/g, (n) => ".".repeat(Number(n)))
  .split("")
  .flatMap((kind, i) => (kind === "." ? [] : [{ kind, home: squares[i] }]));

const column = (square: string) => "abcdefgh".indexOf(square[0]);
const row = (square: string) => 8 - Number(square[1]);

/** Where each piece stands after these moves, in the order of `pieces`. */
function positions(moves: Move[]) {
  const at = pieces.map((piece) => ({ square: piece.home, taken: false }));
  for (const { from, to } of moves) {
    const taken = at.find((p) => !p.taken && p.square === to);
    const moved = at.find((p) => !p.taken && p.square === from);
    if (taken) taken.taken = true;
    if (moved) moved.square = to;
  }
  return at;
}

function BoardArrow({ role, from, to }: Arrow) {
  const x1 = column(from) + 0.5;
  const y1 = row(from) + 0.5;
  const dx = column(to) + 0.5 - x1;
  const dy = row(to) + 0.5 - y1;
  const length = Math.hypot(dx, dy) - 0.12;
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  const neck = length - 0.42;
  return (
    <g transform={`translate(${x1} ${y1}) rotate(${angle})`}>
      <path
        className={"gameArrow " + role}
        d={`M.12-.1H${neck}V-.27L${length} 0L${neck} .27V.1H.12Z`}
        fill={roles[role].color}
      />
    </g>
  );
}

const signed = (score: number) =>
  (score > 0 ? "+" : "−") + Math.abs(score).toFixed(1);
/** How much of the bar is White’s. Stockfish’s usual win-chance curve. */
const whiteShare = (score: number) => 100 / (1 + Math.exp(-0.368 * score));

export function NewsletterPuzzle() {
  const [frame, setFrame] = useState(0);
  const { panel, playing, setPlaying } = useAutoplay(STEP_MS, () =>
    setFrame((f) => (f + 1) % FRAMES),
  );
  const choice = frame ? Math.floor((frame - 1) / PLIES) : null;
  const ply = frame ? ((frame - 1) % PLIES) + 1 : 0;
  const moves = choice === null ? [] : lines[choice].moves.slice(0, ply);
  const last = moves.at(-1);
  const arrows = last?.arrows ?? startArrows;
  const score = last?.score ?? startScore;
  const standing = positions(moves);

  function show(next: number) {
    setPlaying(false);
    setFrame(next);
  }

  return (
    <div className="puzzlePanel" ref={panel}>
      <div className="gameTable">
        <div className="gameBoard">
          <div className="gameEval" aria-hidden="true">
            <i style={{ height: whiteShare(score) + "%" }} />
          </div>
          <div
            className="gameGrid"
            role="img"
            aria-label={
              last
                ? `Board after ${last.san}`
                : "White to play. A black knight on d4 can be attacked with c3 or captured by the knight on f3. Black’s queen is on g6."
            }
          >
            {squares.map((square, i) => (
              <span
                key={square}
                className={
                  last && [last.from, last.to].includes(square) ? "marked" : ""
                }
              >
                {i % 8 === 0 && <small>{square[1]}</small>}
                {i >= 56 && <b>{square[0]}</b>}
              </span>
            ))}
            {pieces.map(({ kind, home }, i) => (
              <svg
                key={home}
                className="gamePiece"
                viewBox="0 0 40 40"
                style={{
                  left: column(standing[i].square) * 12.5 + "%",
                  top: row(standing[i].square) * 12.5 + "%",
                  opacity: standing[i].taken ? 0 : 1,
                }}
              >
                <path
                  d={shapes[kind.toLowerCase()]}
                  stroke="#17251f"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  fill={kind === kind.toLowerCase() ? "#17251f" : "#fffdf2"}
                />
              </svg>
            ))}
            <svg className="gameArrows" viewBox="0 0 8 8" key={frame}>
              {arrows.map((arrow) => (
                <BoardArrow key={arrow.role} {...arrow} />
              ))}
            </svg>
          </div>
        </div>
        <ul className="gameLegend" aria-label="Arrow colours">
          {arrows.map(({ role, text }) => (
            <li key={role}>
              <i style={{ background: roles[role].color }} />
              {roles[role].label} <b>{text}</b>
            </li>
          ))}
          {!arrows.length && <li>End of this line</li>}
        </ul>
      </div>
      <div className="gameNotes">
        <div className="demoBar">
          <span>Habits / Move 15</span>
          <button
            aria-label={playing ? "Pause Habits demo" : "Play Habits demo"}
            onClick={() => setPlaying(!playing)}
          >
            {playing ? <Pause /> : <Play />}
          </button>
        </div>
        <p className="demoTitle">
          {choice === null ? "White to move" : lines[choice].name}
        </p>
        <p className="gameScore">
          I’m White · Engine <b>{signed(score)}</b>
        </p>
        <div
          className="gameChoices"
          role="group"
          aria-label="Compare the moves"
        >
          {lines.map(({ name, moves: [first] }, i) => (
            <button
              key={name}
              aria-pressed={choice === i}
              onClick={() => show(1 + i * PLIES)}
            >
              {first.san}
              <small>{name}</small>
            </button>
          ))}
        </div>
        <div className="gameText" aria-live={playing ? "off" : "polite"}>
          {last ? (
            <>
              <b>
                {15 + Math.floor((ply - 1) / 2)}
                {ply % 2 ? ". " : "… "}
                {last.san}
              </b>{" "}
              {last.text}
            </>
          ) : (
            "Attack the knight with a pawn, or take it now? Follow the arrows to compare my move with the best one."
          )}
        </div>
        <div className="gameNav">
          <button
            aria-label="Back to the start"
            onClick={() => show(0)}
            disabled={!frame}
          >
            <RotateCcw />
          </button>
          <button
            aria-label="Previous move"
            disabled={!frame}
            onClick={() => show(ply === 1 ? 0 : frame - 1)}
          >
            <ChevronLeft />
          </button>
          <span>
            {ply} / {PLIES}
          </span>
          <button
            aria-label="Next move"
            disabled={ply === PLIES}
            onClick={() => show(frame + 1)}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
}
