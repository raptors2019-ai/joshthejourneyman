"use client";
import { useId, useState } from "react";
import type { Experiment } from "@/lib/experiments";

function MathDemo() {
  const [score, setScore] = useState(8);
  return (
    <>
      <div className="demoLabel">Try it · Mastery threshold</div>
      <h3>Ready for the next lesson?</h3>
      <div className="ten" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <i className={i < score ? "answered" : ""} key={i}>
            {i < score ? "✓" : "×"}
          </i>
        ))}
      </div>
      <label>
        Correct answers <strong>{score} / 10</strong>
        <input
          type="range"
          min="0"
          max="10"
          value={score}
          onChange={(e) => setScore(Number(e.target.value))}
        />
      </label>
      <p aria-live="polite">
        {score * 10}% ·{" "}
        {score >= 9
          ? "Next lesson unlocked. The student reached the 90% threshold."
          : "Practice again. The tutor reviews missed questions and suggests a focused lesson."}
      </p>
    </>
  );
}

function ChessDemo() {
  const [solved, setSolved] = useState(false);
  return (
    <div className="mate">
      <div
        className="board"
        role="img"
        aria-label={
          solved
            ? "White queen on g7 delivers mate to the black king on h8, protected by the white king on f6."
            : "White king on f6 and queen on g6. Black king on h8. White to move."
        }
      >
        <span>♚</span>
        <span>♔</span>
        <span className={solved ? "solved" : ""}>♕</span>
      </div>
      <div>
        <div className="demoLabel">Example · White to move</div>
        <h3>Mate in one</h3>
        <p aria-live="polite">
          {solved
            ? "Qg7# · The king on f6 protects the queen, which covers both escape squares."
            : "The black king is in the corner. Where can the queen give check and stay protected?"}
        </p>
        <button onClick={() => setSolved(!solved)}>
          {solved ? "Reset position" : "Show the move"}
        </button>
      </div>
    </div>
  );
}

const steps = [
  [
    "Ask",
    "The reader asks a question in their own words. The model rewrites it as a search query.",
  ],
  [
    "Retrieve",
    "The system searches the indexed collection for passages with a similar meaning.",
  ],
  [
    "Verify",
    "The assistant must cite the passages it uses. If nothing relevant comes back, it should say so.",
  ],
];
const guides = {
  retrieval: {
    label: "Walkthrough · Retrieval",
    heading: "From question to source",
    steps,
  },
  onboarding: {
    label: "Coaching example · Claude Code",
    heading: "From an idea to a change she can check",
    steps: [
      [
        "Describe",
        "I want visitors to see my work in an order I’ve chosen. Right now the pieces move around when I reload the page. Show me what controls that order before changing anything.",
      ],
      [
        "Show",
        "Here’s my grid plan. Match the order in each tab, starting at the top left. Keep the existing links to the projects. If you can’t find an image, tell me which one.",
      ],
      [
        "Check",
        "Show me the homepage on a phone and a laptop. Refresh it twice to check that the order holds, then walk me through what changed before I merge it.",
      ],
    ],
  },
  tooling: {
    label: "An editing experiment",
    heading: "Would you keep the pause?",
    steps: [
      [
        "Watch",
        "Imagine someone delivers a punchline. There’s a beat of silence, then their friend looks straight into the camera.",
      ],
      [
        "Try a cut",
        "Cut on the punchline and the next shot lands right on the beat. It feels fast, like the reel that inspired the edit.",
      ],
      [
        "Review",
        "A second opinion gives me another idea. Let the shot run just long enough to catch that look. Which version makes you laugh?",
      ],
    ],
  },
};
function Walkthrough({ kind }: { kind: keyof typeof guides }) {
  const { label, heading, steps } = guides[kind];
  const group = useId();
  return (
    <>
      <div className="demoLabel">{label}</div>
      <h3>{heading}</h3>
      <div className="flow" role="radiogroup" aria-label={heading}>
        {steps.map(([name, description], i) => (
          <div className="flowStep" key={name}>
            <input
              type="radio"
              id={group + i}
              name={group}
              defaultChecked={i === 0}
              aria-describedby={group + "text" + i}
            />
            <label htmlFor={group + i}>
              {i + 1}. {name}
            </label>
            <p id={group + "text" + i}>{description}</p>
          </div>
        ))}
      </div>
    </>
  );
}
export function ExperimentDemo({ kind }: { kind: Experiment["kind"] }) {
  return (
    <div className="experimentDemo">
      {kind === "math" ? (
        <MathDemo />
      ) : kind === "chess" ? (
        <ChessDemo />
      ) : (
        <Walkthrough kind={kind} />
      )}
    </div>
  );
}
