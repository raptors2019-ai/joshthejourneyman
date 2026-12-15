"use client";
import { resumeLink } from "@/lib/contact";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, AudioLines, Pause, Play } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import Waves from "./Waves";

export default function Stage({ paper }: { paper: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [shape, setShape] = useState(0);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    const el = stage.current;
    if (!paper || paused || !el) return;
    let frame = 0;
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !el) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty(
          "--dx",
          ((event.clientX - rect.left) / rect.width - 0.5) * 18 + "px",
        );
        el.style.setProperty(
          "--dy",
          ((event.clientY - rect.top) / rect.height - 0.5) * 18 + "px",
        );
      });
    }
    function reset() {
      cancelAnimationFrame(frame);
      el?.style.removeProperty("--dx");
      el?.style.removeProperty("--dy");
    }
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", reset);
    return () => {
      reset();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", reset);
    };
  }, [paper, paused]);
  const pause = (
    <button
      aria-label={paused ? "Play animation" : "Pause animation"}
      onClick={() => setPaused(!paused)}
    >
      {paused ? <Play size={16} /> : <Pause size={16} />}
    </button>
  );
  return (
    <div className={paused ? "stage stopped" : "stage"} ref={stage}>
      {!paper && <Waves paused={paused} shape={shape} />}
      <nav aria-label="Main">
        <a
          href="#top"
          className="wordmark"
          aria-label="Josh Singarayer, back to top"
        >
          {paper ? (
            <Image
              className="logoMark"
              src="/mark.svg"
              alt=""
              width={42}
              height={42}
            />
          ) : (
            <>
              <AudioLines /> Singarayer
            </>
          )}
        </a>
        <a href={paper ? "#work" : "#projects"}>Work</a>
        {paper && <a href="#projects">Builds</a>}
        <a href={paper ? "#writing" : "#notes"}>Writing</a>
        {!paper && <a href="/about">About</a>}
        <a href="#reach">
          Contact <ArrowUpRight size={17} />
        </a>
      </nav>
      {paper ? (
        <>
          <div className="spread">
            <div>
              <div className="caption">AI Builder &amp; Enabler</div>
              <h1>
                Josh
                <br />
                <em>Singarayer</em>
              </h1>
              <p>
                I build software with AI and teach teams how to use it. I’m the
                AI Product Owner at Anju Software, where I’ve shipped 5+ tools
                in my first ten months.
              </p>
              <div className="launch">
                <a className="jump" href="#work">
                  <ArrowDown /> My 2026 at Anju
                </a>
                <a href="https://www.linkedin.com/in/joshuasingarayer/">
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <div className="print">
              <i aria-hidden="true" />
              <Image
                alt="A mountain hiker collaged onto a marble head"
                src="/edition.png"
                priority
                width={1254}
                height={1254}
                sizes="(max-width:700px) 75vw, 42vw"
              />
            </div>
          </div>
          <div className="colophon caption">
            <a href={resumeLink}>
              Request résumé <span aria-hidden="true">↗</span>
            </a>
            {pause}
          </div>
        </>
      ) : (
        <>
          <div className="signal-copy">
            <div className="caption">
              AI Enabler &nbsp; / &nbsp; Forward Deployed Builder
            </div>
            <h1>Josh Singarayer</h1>
            <p>I turn manual work into AI tools that teams use every day.</p>
            <a className="jump" href="#projects">
              Explore work <ArrowDown size={17} />
            </a>
          </div>
          <div className="deck">
            <button
              className="caption"
              onClick={() => setShape((shape + 1) % 3)}
            >
              <AudioLines size={18} />{" "}
              {["01 / Tide", "02 / Pulse", "03 / Orbit"][shape]}{" "}
              <span>
                Change pattern <span aria-hidden="true">↗</span>
              </span>
            </button>
            {pause}
          </div>
        </>
      )}
    </div>
  );
}
