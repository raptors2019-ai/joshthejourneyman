import { useEffect, useRef, useState } from "react";

/**
 * Steps a demo forward on a timer. It only moves while someone can see it,
 * respects the page-wide pause, and stays still for reduced motion. Anything
 * marked `data-hold` pauses it while it’s hovered or focused, so a control
 * never disappears from under a pointer or keyboard.
 */
export function useAutoplay(ms: number, advance: () => void) {
  const panel = useRef<HTMLDivElement>(null);
  const latest = useRef(advance);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    latest.current = advance;
  });

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = panel.current;
    if (!playing || !el) return;
    let visible = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    const timer = setInterval(() => {
      const held =
        document.hidden ||
        document.querySelector(".stopped") ||
        el.querySelector("[data-hold]:is(:hover, :focus-within)");
      if (visible && !held) latest.current();
    }, ms);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [playing, ms]);

  return { panel, playing, setPlaying };
}
