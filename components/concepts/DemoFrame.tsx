import { useState, type ReactNode } from "react";
import { ChevronRight, Pause, Play, type LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";
import { useAutoplay } from "./use-autoplay";

export interface DemoStep {
  id: string;
  label: string;
  icon: IconType | LucideIcon;
  title: string;
  detail: string;
}

/** Shared frame for a step-by-step demo: the stage, its steps and the notes. */
export function DemoFrame<Step extends DemoStep>({
  name,
  className,
  steps,
  ms,
  children,
}: {
  name: string;
  className: string;
  steps: Step[];
  ms: number;
  /** Draws the stage. Call `stop` when someone uses a control inside it. */
  children: (step: Step, stop: () => void) => ReactNode;
}) {
  const [index, setIndex] = useState(0);
  const { panel, playing, setPlaying } = useAutoplay(ms, () =>
    setIndex((i) => (i + 1) % steps.length),
  );
  const current = steps[index];

  function open(i: number) {
    setPlaying(false);
    setIndex(i);
  }

  return (
    <div className={className + (playing ? "" : " held")} ref={panel}>
      <div className="demoBar">
        <span>{name}</span>
        <button
          aria-label={(playing ? "Pause " : "Play ") + name + " demo"}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <Pause /> : <Play />}
        </button>
      </div>
      {children(current, () => setPlaying(false))}
      <div
        className="demoSteps"
        role="group"
        aria-label={`Explore the ${name} steps`}
      >
        {steps.map(({ id, label, icon: Icon }, i) => (
          <button key={id} aria-pressed={i === index} onClick={() => open(i)}>
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </div>
      <div aria-live={playing ? "off" : "polite"}>
        <div className="demoNotes" key={current.id}>
          <p className="demoTitle">{current.title}</p>
          {current.detail}
        </div>
      </div>
      <button
        className="demoNext"
        onClick={() => open((index + 1) % steps.length)}
      >
        0{index + 1} / 0{steps.length} &nbsp;{" "}
        {index === steps.length - 1 ? "Start again" : "Next step"}{" "}
        <ChevronRight aria-hidden="true" />
      </button>
    </div>
  );
}
