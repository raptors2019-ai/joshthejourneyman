"use client";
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
    title: "Can three models edit a travel film?",
    body: "I built a local editor that turned 900 photos and clips into a trip recap. Grok directs, Claude plans the cut and ChatGPT reviews it. I can pin feedback to a frame and compare versions.",
    image: "",
    alt: "",
    href: "",
    action: "",
  },
  {
    name: "Habits Chess Coach",
    label: "Product experimentation",
    dates: "Jul–Dec 2026",
    title: "Giving chess practice a clear goal",
    body: "My first chess tutor struggled to explain open-ended strategy. I shifted toward puzzles with a verifiable answer. In Habits, players can practice one pattern at a time, like a back-rank mate.",
    image: "/habits.png",
    alt: "A back-rank mate puzzle in the Habits trainer",
    href: "/posts/ai-chess-tutor",
    action: "Read the original experiment",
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
        <div className="proof">
          {item.image ? (
            <Image
              src={item.image}
              alt={item.alt}
              width={1280}
              height={800}
              sizes="(max-width:760px) 90vw, 52vw"
            />
          ) : (
            <div className="timeline">
              <div className="caption">
                Studio &nbsp; / &nbsp; How a cut comes together
              </div>
              {["Grok · Direction", "Claude · Editing", "ChatGPT · Review"].map(
                (step, i) => (
                  <div key={step} className="track">
                    <span>{step}</span>
                    <i style={{ marginLeft: i * 14 + "%" }} />
                  </div>
                ),
              )}
            </div>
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
