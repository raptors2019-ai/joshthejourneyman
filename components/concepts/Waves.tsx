"use client";
import { useEffect, useRef } from "react";

export default function Waves({
  paused,
  shape,
}: {
  paused: boolean;
  shape: number;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const time = useRef(0);
  useEffect(() => {
    const node = canvas.current!;
    const ctx = node.getContext("2d")!;
    const stage = node.parentElement!;
    let w = 0,
      h = 0,
      frame = 0,
      previous = 0,
      aim = 0.5,
      focus = 0.5,
      visible = true;
    function draw(now: number) {
      if (!paused && visible) frame = requestAnimationFrame(draw);
      if (previous && now - previous < 32) return;
      time.current += previous ? Math.min(50, now - previous) * 0.0005 : 0;
      previous = now;
      focus += (aim - focus) * 0.06;
      const t = time.current;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      const columns = Math.min(460, Math.round(w / 2.6));
      for (let row = 0; row < 100; row++) {
        const depth = row / 100;
        ctx.fillStyle =
          "rgba(" +
          Math.round(25 + depth * 44) +
          "," +
          Math.round(90 + depth * 108) +
          ",255," +
          (0.15 + depth * 0.62) +
          ")";
        const size = 0.6 + depth * 1.35;
        for (let col = 0; col < columns; col++) {
          const x = col / columns;
          const u = x * 7 + depth * 2;
          const bend = Math.exp(-25 * (x - focus) ** 2);
          let px = x,
            py;
          if (shape === 2) {
            const a = 2 * Math.PI * x + t * 0.4;
            const radius =
              0.32 + depth * 0.28 + 0.05 * Math.sin(a * 5 + t * 2 + depth * 5);
            px = 0.5 + Math.cos(a) * radius;
            py =
              0.52 + Math.sin(a) * radius * 0.87 + Math.cos(a * 3 + t) * 0.06;
          } else {
            const ripple =
              shape === 0
                ? Math.sin(u + t) * 0.082 +
                  Math.cos(1.7 * u - t + depth * 3) * 0.068
                : Math.sin(19 * x - t * 2 + depth * 4) * (0.03 + 0.18 * bend);
            py =
              0.71 +
              depth * 0.26 +
              ripple -
              0.12 * Math.abs(2 * x - 1) -
              0.09 * bend * Math.sin(depth * 3 + t);
          }
          ctx.fillRect(px * w, py * h, size, size);
        }
      }
    }
    function restart() {
      cancelAnimationFrame(frame);
      previous = 0;
      draw(performance.now());
    }
    function resize() {
      const scale = Math.min(2, devicePixelRatio);
      w = node.clientWidth;
      h = node.clientHeight;
      node.width = w * scale;
      node.height = h * scale;
      ctx.scale(scale, scale);
      restart();
    }
    function move(e: PointerEvent) {
      aim = (e.clientX - node.getBoundingClientRect().left) / w;
    }
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    const sizing = new ResizeObserver(resize);
    view.observe(node);
    sizing.observe(node);
    stage.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      sizing.disconnect();
      view.disconnect();
      stage.removeEventListener("pointermove", move);
    };
  }, [paused, shape]);
  return <canvas ref={canvas} aria-hidden="true" />;
}
