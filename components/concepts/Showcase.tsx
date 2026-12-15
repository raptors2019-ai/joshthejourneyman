"use client";
import { NewsletterPuzzle } from "./ProjectDemos";
import { StudioFlow } from "./StudioFlow";
import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    name: "Claude Code Guide",
    label: "AI enablement",
    dates: "Jan–Feb 2026",
    title: "Teaching people to build their first tool",
    body: "I made a 14-slide walkthrough for colleagues who don’t code. It takes them from installation to writing a spec and checking what the agent built.",
    image: "/guide.png",
    alt: "Welcome slide from the interactive Claude Code guide",
    href: "https://claudeslides.vercel.app/",
    action: "Try the guide",
  },
  {
    name: "Studio",
    label: "Multi-agent video editing",
    dates: "Nov–Dec 2026",
    title: "From camera roll to first cut",
    body: "I built Studio to turn a full camera roll into something I’d actually watch again. Claude, Codex and Grok each take a part of the edit. Then a Premiere handoff lets Saph finish it in her own style.",
    image: "",
    alt: "",
    href: "/posts/t3-code",
    action: "Read the Studio story",
  },
  {
    name: "Habits Chess Coach",
    label: "Product experimentation",
    dates: "Jul–Dec 2026",
    title: "Turning my own games into practice",
    body: "Every ten games, Habits sends me a newsletter with positions worth revisiting. Try this one from “One More Move, Then Let Go” and compare my move with Stockfish’s pick.",
    image: "",
    alt: "",
    href: "/posts/ai-chess-tutor#habits",
    action: "Read the 2026 update",
  },
];
export default function Showcase() {
  const [current, setCurrent] = useState(0);
  const item = projects[current];
  return (
    <>
      <div className="chooser" role="group" aria-label="Choose a build">
        {projects.map((project, i) => (
          <button
            key={project.name}
            aria-pressed={current === i}
            onClick={() => setCurrent(i)}
          >
            <span>0{i + 1}</span>
            {project.name}
          </button>
        ))}
      </div>
      <article className="feature" key={item.name} aria-live="polite">
        <div className={item.image ? "proof" : "projectDemo"}>
          {item.image ? (
            <Image
              src={item.image}
              alt={item.alt}
              width={1280}
              height={800}
              sizes="(max-width:760px) 90vw, 52vw"
            />
          ) : item.name === "Studio" ? (
            <StudioFlow />
          ) : (
            <NewsletterPuzzle />
          )}
        </div>
        <div>
          <div className="caption">
            {item.label} · {item.dates}
          </div>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
          {item.href && (
            <a href={item.href}>
              {item.action} <ArrowUpRight size={18} />
            </a>
          )}
        </div>
      </article>
    </>
  );
}
