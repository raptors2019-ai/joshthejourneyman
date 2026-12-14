"use client";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, AudioLines, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import Waves from "./Waves";

export default function Stage({ paper }: { paper: boolean }) {
  const [paused, setPaused] = useState(false);
  const [shape, setShape] = useState(0);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);
  const pause = (
    <button
      aria-label={paused ? "Play animation" : "Pause animation"}
      onClick={() => setPaused(!paused)}
    >
      {paused ? <Play size={16} /> : <Pause size={16} />}
    </button>
  );
  return (
    <div
      className={paused ? "stage stopped" : "stage"}
      onPointerMove={(e) => {
        const el = e.currentTarget;
        const rect = el.getBoundingClientRect();
        el.style.setProperty(
          "--dx",
          ((e.clientX - rect.left) / rect.width - 0.5) * 28 + "px",
        );
        el.style.setProperty(
          "--dy",
          ((e.clientY - rect.top) / rect.height - 0.5) * 28 + "px",
        );
      }}
    >
      {!paper && <Waves paused={paused} shape={shape} />}
      <nav>
        <a href="#top" className="wordmark">
          {paper ? (
            <>
              <b>✳</b> JS.
            </>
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
                I build software with AI and teach teams how to use it. Most
                recently, I shipped five tools in ten months at Anju Software.
              </p>
              <div className="launch">
                <a className="jump" href="#work">
                  <ArrowDown /> My year at Anju
                </a>
                <a href="https://www.linkedin.com/in/joshuasingarayer/">
                  LinkedIn ↗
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
            <a href="mailto:joshuasingarayer@gmail.com?subject=R%C3%A9sum%C3%A9%20request">
              Request résumé ↗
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
              <span>Change pattern ↗</span>
            </button>
            {pause}
          </div>
        </>
      )}
    </div>
  );
}
