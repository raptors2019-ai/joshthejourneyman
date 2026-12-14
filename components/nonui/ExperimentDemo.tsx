"use client";
import { useState } from "react";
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
function RetrievalDemo() {
  const [step, setStep] = useState(0);
  return (
    <>
      <div className="demoLabel">Walkthrough · Retrieval</div>
      <h3>From question to source</h3>
      <div className="flow">
        {steps.map(([name], i) => (
          <button
            key={name}
            aria-pressed={i === step}
            onClick={() => setStep(i)}
          >
            {i + 1}. {name}
          </button>
        ))}
      </div>
      <p aria-live="polite">{steps[step][1]}</p>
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
        <RetrievalDemo />
      )}
    </div>
  );
}
