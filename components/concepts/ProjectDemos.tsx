"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Cloud,
  Laptop,
  Server,
  Film,
  Play,
  Pause,
} from "lucide-react";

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

const stages = [
  {
    label: "iCloud",
    icon: Cloud,
    title: "900 moments in New York",
    detail:
      "747 photos and 153 clips. I grouped similar shots and picked out the moments I wanted to keep.",
  },
  {
    label: "My Mac",
    icon: Laptop,
    title: "A first cut in Studio",
    detail:
      "My footage and projects live here. I can pin feedback to a frame and compare different versions.",
  },
  {
    label: "Grok Bot VM",
    icon: Server,
    title: "A second set of eyes",
    detail:
      "Grok reviews the cut. The bot and T3 coding agents can keep working even when my Mac is closed.",
  },
  {
    label: "Premiere",
    icon: Film,
    title: "Room for a personal touch",
    detail:
      "Saph gets an editable timeline with alternate takes in their own sequence. She decides what makes the cut.",
  },
];

export function StudioFlow() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const stage = stages[step];
  return (
    <div className={"studioPanel" + (paused ? " paused" : "")}>
      <div className="studioBar">
        <span>Studio &nbsp; / &nbsp; NYC</span>
        <button
          aria-label={paused ? "Play animation" : "Pause animation"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </div>
      <svg className="studioScene" viewBox="0 0 640 170" aria-hidden="true">
        <rect width="640" height="170" fill="#ff7148" />
        <circle cx="427" cy="79" r="64" fill="#ffda78" />
        <path
          fill="#bb4350"
          d="M0 118V66H54V99H102V45H139V95H181V58H235V93H282V36H312V90H381V71H397V95H442V56H472V87H555V33H595V71H640V170H0Z"
        />
        <path
          fill="#291e39"
          d="M0 170V88H38V121H84V72H115V126H147V77H160V50H166L172 13L178 50H185V77H198V139H257V102H302V126H336V88H359V125H408V109H453V134H506V102H539V133H600V94H640V170Z"
        />
        <g stroke="#ffdb9c" strokeDasharray="5 6" strokeWidth="4">
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M155 ${90 + i * 10}h38 M92 ${84 + i * 10}h17 M268 ${113 + i * 10}h25 M610 ${102 + i * 10}h23`}
            />
          ))}
        </g>
        <path
          d="M0 148H640M310 144V55H332V144M502 144V55H524V144"
          fill="none"
          stroke="#14141c"
          strokeWidth="9"
        />
        <path
          d="M200 143Q268 135 310 56H332Q414 200 502 56H524Q577 141 640 138"
          fill="none"
          stroke="#14141c"
          strokeWidth="4"
        />
        <g className="playHead">
          <path d="M0 0V170" stroke="white" strokeWidth="2" />
          <path d="M-9 0H9L0 13Z" fill="white" />
        </g>
      </svg>
      <div
        className="studioSteps"
        role="group"
        aria-label="Explore the Studio workflow"
      >
        {stages.map(({ label, icon: Icon }, i) => (
          <button
            key={label}
            aria-pressed={i === step}
            onClick={() => setStep(i)}
          >
            <Icon />
            <span>{label}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite" className="studioNotes" key={step}>
        <h4>{stage.title}</h4>
        {stage.detail}
      </div>
      <button
        className="studioNext"
        onClick={() => setStep((step + 1) % stages.length)}
      >
        0{step + 1} / 04 &nbsp; {step === 3 ? "Start again" : "Next step"}{" "}
        <ChevronRight />
      </button>
    </div>
  );
}
