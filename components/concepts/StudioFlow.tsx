"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bot,
  ChevronRight,
  Laptop,
  MapPin,
  Pause,
  Play,
  type LucideIcon,
} from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiAdobepremierepro,
  SiClaude,
  SiIcloud,
  SiOpenai,
} from "react-icons/si";
import { ClipArt, type Shot } from "./ClipArt";

const STEP_MS = 4800;

interface Step {
  id: "icloud" | "mac" | "claude" | "codex" | "grok" | "premiere";
  label: string;
  icon: IconType | LucideIcon;
  title: string;
  detail: string;
  /** Shown beside the preview while this step is open. */
  note?: { from: string; text: string };
}

const steps: Step[] = [
  {
    id: "icloud",
    label: "iCloud",
    icon: SiIcloud,
    title: "It starts in my camera roll",
    detail:
      "A birthday, a pickup game, dinner on the stove. Studio spots the near-copies and I pick the shots worth keeping.",
  },
  {
    id: "mac",
    label: "My Mac",
    icon: Laptop,
    title: "The project lives here",
    detail:
      "My footage stays on my Mac. I can pin a note to a frame and compare different versions.",
    note: { from: "My note", text: "Can we open on something fun?" },
  },
  {
    id: "claude",
    label: "Claude",
    icon: SiClaude,
    title: "Claude turns notes into a plan",
    detail:
      "It takes my notes, along with what Grok noticed in reels I like, and maps out an edit I can play with.",
    note: {
      from: "Claude’s plan",
      text: "Start with the laugh. Save the cake for last.",
    },
  },
  {
    id: "codex",
    label: "Codex",
    icon: SiOpenai,
    title: "Codex makes the cut",
    detail:
      "GPT-6.3 Astra handles the editing. It puts the shots in order, trims them and picks up the pace.",
    note: { from: "Codex’s edit", text: "Six shots, reordered and trimmed." },
  },
  {
    id: "grok",
    label: "Grok Bot",
    icon: Bot,
    title: "Grok is the second set of eyes",
    detail:
      "It reviews the cut from its own virtual machine. The bot and my coding agents can keep working even when my Mac is closed.",
    note: {
      from: "Grok’s review",
      text: "Her face is cropped in the first shot. Pull back.",
    },
  },
  {
    id: "premiere",
    label: "Premiere",
    icon: SiAdobepremierepro,
    title: "Room for a personal touch",
    detail:
      "Saph gets an editable timeline, with alternate takes to swap in. She decides what makes the cut.",
  },
];

// Every clip keeps its identity as it moves, so positions are per view:
// x, y, width and height on a 640 × 400 stage.
type Box = readonly [x: number, y: number, w: number, h: number];
interface Clip {
  shot: Shot;
  /** A near-copy: set aside during the edit, back as an alternate take. */
  spare?: boolean;
  order?: number;
  roll: Box;
  rough: Box;
  cut: Box;
  premiere: Box;
}
const clips: Clip[] = [
  {
    shot: "cake",
    spare: true,
    roll: [175, 28, 139, 164],
    rough: [24, 292, 92, 80],
    cut: [476, 292, 140, 80],
    premiere: [493, 36, 123, 92],
  },
  {
    shot: "hoop",
    spare: true,
    roll: [175, 208, 139, 164],
    rough: [124, 292, 92, 80],
    cut: [154, 292, 74, 80],
    premiere: [199, 36, 67, 92],
  },
  {
    shot: "cake",
    order: 6,
    roll: [24, 28, 139, 164],
    rough: [24, 292, 92, 80],
    cut: [476, 292, 140, 80],
    premiere: [493, 144, 123, 92],
  },
  {
    shot: "hoop",
    order: 2,
    roll: [24, 208, 139, 164],
    rough: [124, 292, 92, 80],
    cut: [154, 292, 74, 80],
    premiere: [199, 144, 67, 92],
  },
  {
    shot: "pan",
    order: 4,
    roll: [326, 28, 139, 164],
    rough: [224, 292, 92, 80],
    cut: [306, 292, 84, 80],
    premiere: [338, 144, 76, 92],
  },
  {
    shot: "laugh",
    order: 1,
    roll: [326, 208, 139, 164],
    rough: [324, 292, 92, 80],
    cut: [24, 292, 122, 80],
    premiere: [80, 144, 111, 92],
  },
  {
    shot: "dog",
    order: 3,
    roll: [477, 28, 139, 164],
    rough: [424, 292, 92, 80],
    cut: [236, 292, 62, 80],
    premiere: [274, 144, 56, 92],
  },
  {
    shot: "sunset",
    order: 5,
    roll: [477, 208, 139, 164],
    rough: [524, 292, 92, 80],
    cut: [398, 292, 70, 80],
    premiere: [422, 144, 63, 92],
  },
];

function view(id: Step["id"]): "roll" | "rough" | "cut" | "premiere" {
  if (id === "icloud") return "roll";
  if (id === "premiere") return "premiere";
  return id === "mac" || id === "claude" ? "rough" : "cut";
}
function place([x, y, w, h]: Box) {
  return {
    left: x / 6.4 + "%",
    top: y / 4 + "%",
    width: w / 6.4 + "%",
    height: h / 4 + "%",
  };
}

export function StudioFlow() {
  const panel = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const current = steps[step];

  useEffect(() => {
    setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // Move on only while someone can see it, and respect the page-wide pause.
  useEffect(() => {
    if (!playing || !panel.current) return;
    let visible = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.4 },
    );
    observer.observe(panel.current);
    const timer = setInterval(() => {
      if (visible && !document.hidden && !document.querySelector(".stopped"))
        setStep((i) => (i + 1) % steps.length);
    }, STEP_MS);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [playing]);

  function open(i: number) {
    setPlaying(false);
    setStep(i);
  }

  return (
    <div
      className={"studioPanel" + (playing ? "" : " held")}
      ref={panel}
      aria-live={playing ? "off" : "polite"}
    >
      <div className="studioBar">
        <span>Studio</span>
        <button
          aria-label={playing ? "Pause animation" : "Play animation"}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <Pause /> : <Play />}
        </button>
      </div>
      <div className="studioStage" data-step={current.id} aria-hidden="true">
        <div className="studioMonitor">
          <ClipArt shot={current.id === "mac" ? "cake" : "laugh"} />
          <MapPin className="studioPin" />
          <i className="studioCrop" />
        </div>
        <div className="studioNote" key={current.id}>
          {current.note && (
            <>
              <b>
                <current.icon />
                {current.note.from}
              </b>
              {current.note.text}
            </>
          )}
        </div>
        <div className="studioTracks">
          <span>ALT</span>
          <span>V1</span>
          <span>A1</span>
          <svg viewBox="0 0 536 92" preserveAspectRatio="none">
            <path
              d={Array.from({ length: 67 }, (_, i) => {
                const tall =
                  8 + Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.23)) * 34;
                return `M${i * 8 + 4} ${(46 - tall).toFixed(1)}V${(46 + tall).toFixed(1)}`;
              }).join("")}
            />
          </svg>
        </div>
        {clips.map((clip, i) => (
          <div
            key={i}
            className={"studioClip" + (clip.spare ? " spare" : "")}
            style={place(clip[view(current.id)])}
          >
            <ClipArt shot={clip.shot} />
            {clip.order && <b>{clip.order}</b>}
          </div>
        ))}
        <i className="studioHead" />
      </div>
      <div
        className="studioSteps"
        role="group"
        aria-label="Explore the Studio workflow"
      >
        {steps.map(({ id, label, icon: Icon }, i) => (
          <button key={id} aria-pressed={i === step} onClick={() => open(i)}>
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </div>
      <div className="studioNotes" key={current.id}>
        <h4>{current.title}</h4>
        {current.detail}
      </div>
      <button
        className="studioNext"
        onClick={() => open((step + 1) % steps.length)}
      >
        0{step + 1} / 0{steps.length} &nbsp;{" "}
        {step === steps.length - 1 ? "Start again" : "Next step"}{" "}
        <ChevronRight />
      </button>
    </div>
  );
}
