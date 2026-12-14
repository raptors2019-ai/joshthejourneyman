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
const guides = {
  retrieval: {
    label: "Walkthrough · Retrieval",
    heading: "From question to source",
    steps,
  },
  onboarding: {
    label: "Try a starting prompt",
    heading: "What’s on your desk today?",
    steps: [
      [
        "Invoice",
        "Sketch an invoice using sample data. Show me what my client sees, from the amount due to the payment link and receipt. Ask me what needs to change before we connect anything.",
      ],
      [
        "Website",
        "Help me add a project to my portfolio. Keep the rest of the page intact. Show me the result on a phone and a laptop before publishing.",
      ],
      [
        "Social",
        "Organize these ideas into a weekly plan. Point out which posts still need artwork or a caption. Leave everything in draft for me to review.",
      ],
    ],
  },
  tooling: {
    label: "Example · One change, three roles",
    heading: "Who does what?",
    steps: [
      [
        "Plan",
        "I set the goal and the test. Every résumé link should open a new email to the right address with the subject already filled in.",
      ],
      [
        "Build",
        "One agent finds the links, moves the contact details into a shared file and updates each page to use it.",
      ],
      [
        "Review",
        "A second agent checks the rendered links on desktop and mobile. I review the changes and decide whether to merge.",
      ],
    ],
  },
};
function Walkthrough({ kind }: { kind: keyof typeof guides }) {
  const { label, heading, steps } = guides[kind];
  const [step, setStep] = useState(0);
  return (
    <>
      <div className="demoLabel">{label}</div>
      <h3>{heading}</h3>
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
        <Walkthrough kind={kind} />
      )}
    </div>
  );
}
