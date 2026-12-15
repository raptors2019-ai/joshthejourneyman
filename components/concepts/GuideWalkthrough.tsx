"use client";

import { useState } from "react";
import {
  Check,
  ClipboardCheck,
  FileText,
  Hammer,
  MessageCircleQuestion,
  Search,
} from "lucide-react";
import { DemoFrame, type DemoStep } from "./DemoFrame";

const STEP_MS = 6000;

interface Step extends DemoStep {
  id: "spec" | "plan" | "interview" | "build" | "check";
  /** The line typed into the terminal, then what comes back. */
  prompt: string;
  shell?: boolean;
  output: string[];
}

// The settings page is the worked example from the guide’s Full Walkthrough slide.
const steps: Step[] = [
  {
    id: "spec",
    label: "Spec",
    icon: FileText,
    title: "Say what you want first",
    detail:
      "The example is a settings page. Before any code, you write down the problem and how you’ll know it’s done.",
    prompt: "Help me write a spec for a settings page",
    output: ["Writing spec.md", "3 requirements"],
  },
  {
    id: "plan",
    label: "Plan",
    icon: Search,
    title: "Let it look around",
    detail:
      "In plan mode, Claude can read the project and suggest an approach. It can’t change anything yet.",
    prompt: "claude --permission-mode plan",
    shell: true,
    output: ["Reading the project", "No files changed"],
  },
  {
    id: "interview",
    label: "Interview",
    icon: MessageCircleQuestion,
    title: "Have it interview you",
    detail:
      "The guide calls this the key step. Pick an answer and see what changes in the finished page.",
    prompt: "Read @spec.md and interview me in detail",
    output: ["One thing the spec doesn’t say…"],
  },
  {
    id: "build",
    label: "Build",
    icon: Hammer,
    title: "Approve it, then build",
    detail:
      "You read the plan before saying yes. Then Claude works through the spec one requirement at a time.",
    prompt: "Looks good. Go ahead",
    output: ["Dark mode", "Email updates", "Delete with a confirmation"],
  },
  {
    id: "check",
    label: "Check",
    icon: ClipboardCheck,
    title: "Ask it to prove it works",
    detail:
      "Go back to the spec and test each line. You can try the switches too.",
    prompt: "Reload the page and test every setting",
    output: ["Opening the page", "Checking it against spec.md"],
  },
];

const answers = {
  account: {
    label: "On their account",
    spec: "Dark mode follows you to a new phone.",
    check: "Dark on your phone too",
  },
  browser: {
    label: "In this browser",
    spec: "Dark mode stays on this device.",
    check: "Your phone keeps its own setting",
  },
};
type Answer = keyof typeof answers;

function Switch({
  label,
  on,
  onChange,
}: {
  label: string;
  on: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <button
      className="guideSwitch"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
    >
      {label}
      <i aria-hidden="true" />
    </button>
  );
}

/** The page being built. Its controls work, so the spec can be checked by hand. */
function SettingsPage({
  checking,
  answer,
  onUse,
}: {
  checking: boolean;
  answer: Answer;
  onUse: () => void;
}) {
  // Until someone touches the switch, the check turns dark mode on by itself.
  const [picked, setPicked] = useState<boolean | null>(null);
  const [emails, setEmails] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const dark = picked ?? checking;
  return (
    <div className={"guideApp" + (dark ? " dark" : "")}>
      <strong>Settings</strong>
      <Switch
        label="Dark mode"
        on={dark}
        onChange={(on) => {
          onUse();
          setPicked(on);
        }}
      />
      <Switch
        label="Email updates"
        on={emails}
        onChange={(on) => {
          onUse();
          setEmails(on);
        }}
      />
      <button
        className="guideDelete"
        aria-expanded={deleting}
        onClick={() => {
          onUse();
          setDeleting(!deleting);
        }}
      >
        {deleting ? "Are you sure? Keep my account" : "Delete account"}
      </button>
      {checking && (
        <ul className="guideList">
          {["Still dark after a reload", answers[answer].check].map((text) => (
            <li key={text}>
              <Check aria-hidden="true" /> {text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Sheet({
  step,
  answer,
  onAnswer,
  stop,
}: {
  step: Step["id"];
  answer: Answer;
  onAnswer: (answer: Answer) => void;
  stop: () => void;
}) {
  if (step === "build" || step === "check")
    return (
      <SettingsPage checking={step === "check"} answer={answer} onUse={stop} />
    );
  if (step === "interview")
    return (
      <div className="guideSheet" key={step}>
        <strong>Where should dark mode be saved?</strong>
        <div className="guideAnswers" role="group" aria-label="Your answer">
          {(Object.keys(answers) as Answer[]).map((id) => (
            <button
              key={id}
              aria-pressed={id === answer}
              onClick={() => {
                stop();
                onAnswer(id);
              }}
            >
              {answers[id].label}
            </button>
          ))}
        </div>
        <p aria-live="polite">
          <b>Added to the spec</b>
          {answers[answer].spec}
        </p>
      </div>
    );
  const plan = step === "plan";
  return (
    <div className="guideSheet" key={step}>
      <strong>{plan ? "The plan so far" : "User settings page"}</strong>
      {!plan && <p>People can’t change how the app looks or what it sends.</p>}
      <ul className={"guideList" + (plan ? " numbered" : "")}>
        {(plan
          ? [
              "Find where settings are saved",
              "Add the two switches",
              "Ask before deleting an account",
              "Test it against the spec",
            ]
          : [
              "Dark mode that stays on",
              "A choice about emails",
              "Delete my account, but ask first",
            ]
        ).map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>
    </div>
  );
}

const files: Record<Step["id"], string> = {
  spec: "spec.md",
  plan: "plan mode",
  interview: "question 1",
  build: "localhost",
  check: "localhost",
};

export function GuideWalkthrough() {
  const [answer, setAnswer] = useState<Answer>("account");
  return (
    <DemoFrame
      name="Claude Code Guide"
      className="guidePanel"
      steps={steps}
      ms={STEP_MS}
    >
      {(current, stop) => (
        <div className="guideStage">
          <div className="guideTerminal" aria-hidden="true">
            <div className="guideTitle">
              <i />
              <i />
              <i />
              terminal
            </div>
            <div className="guideLines" key={current.id}>
              <p className="typed">
                <b>{current.shell ? "$" : ">"}</b>
                <span>{current.prompt}</span>
              </p>
              {current.output.map((text) => (
                <p key={text}>
                  <b>●</b>
                  <span>{text}</span>
                </p>
              ))}
            </div>
          </div>
          <div className="guideWindow" data-hold>
            <div className="guideTitle">{files[current.id]}</div>
            <Sheet
              step={current.id}
              answer={answer}
              onAnswer={setAnswer}
              stop={stop}
            />
          </div>
        </div>
      )}
    </DemoFrame>
  );
}
