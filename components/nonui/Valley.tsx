"use client";

import Image from "next/image";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useState } from "react";

export default function Valley() {
  const [paused, setPaused] = useState(false);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!sound) return;
    const context = new AudioContext();
    const notes = [
      220, 330, 440, 494, 659, 494, 440, 330, 196, 294, 392, 440, 587, 440, 392,
      294,
    ];
    let cursor = 0;
    function chime() {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const now = context.currentTime;
      oscillator.frequency.value = notes[cursor++ % notes.length];
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.055, now + 0.09);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start();
      oscillator.stop(now + 3);
    }
    chime();
    const interval = setInterval(chime, 700);
    return () => {
      clearInterval(interval);
      void context.close();
    };
  }, [sound]);

  return (
    <>
      <div className={paused ? "valley paused" : "valley"} aria-hidden="true">
        <Image src="/valley.png" priority fill sizes="100vw" alt="" />
        <div className="flock">
          {[0, 1, 2, 3, 4].map((i) => (
            <i key={i} />
          ))}
        </div>
        {Array.from({ length: 36 }, (_, i) => (
          <i
            className="spark"
            key={i}
            style={{
              left: ((i * 37) % 100) + "%",
              bottom: ((i * 13) % 21) + "%",
              animationDelay: -i * 1.37 + "s",
              animationDuration: 5 + (i % 7) + "s",
            }}
          />
        ))}
      </div>
      <div className="controls">
        <button
          onClick={() => setSound(!sound)}
          aria-label={`Sound ${sound ? "on" : "off"}, ambient music`}
        >
          {sound ? <Volume2 /> : <VolumeX />} Sound {sound ? "on" : "off"}
        </button>
        <button
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play scenery" : "Pause scenery"}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </div>
    </>
  );
}
