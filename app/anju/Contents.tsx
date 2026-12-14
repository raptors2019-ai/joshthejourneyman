"use client";

import { useEffect, useState } from "react";

export default function Contents({
  links,
}: {
  links: { id: string; label: string }[];
}) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const sections = links.map(({ id }) => document.getElementById(id));
    let frame = 0;
    function update() {
      frame = 0;
      const line = innerHeight * 0.32;
      const section = sections.find((el) => {
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= line && rect.bottom + 64 > line;
      });
      setActive(section?.id ?? "");
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [links]);
  return (
    <aside aria-label="In this story">
      <div className="rubric">In this story</div>
      {links.map(({ id, label }) => (
        <a
          key={id}
          href={"#" + id}
          aria-current={active === id ? "location" : undefined}
        >
          {label}
        </a>
      ))}
    </aside>
  );
}
