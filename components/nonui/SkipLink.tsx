"use client";

/** Lets keyboard and screen reader users jump past the navigation. */
export default function SkipLink() {
  return (
    <a
      className="skipLink"
      href="#main"
      onClick={(event) => {
        // The home page keeps its navigation inside main, so aim for the title.
        const title = document.querySelector<HTMLElement>("main h1");
        if (!title) return;
        event.preventDefault();
        title.tabIndex = -1;
        title.focus();
      }}
    >
      Skip to content
    </a>
  );
}
