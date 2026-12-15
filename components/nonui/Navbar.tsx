"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

export default function Navbar() {
  const path = usePathname();
  const home = path === "/journeyman";
  const [open, setOpen] = useState(false);
  if (path === "/anju" || path === "/about" || path.startsWith("/posts/"))
    return (
      <header>
        <nav className="paperbar" aria-label="Main">
          <Link href="/">
            <Image src="/mark.svg" alt="" width={32} height={32} />
            Josh Singarayer
          </Link>
          <Link href="/#work">Work</Link>
          <Link href="/#writing">Writing</Link>
          <Link href="/#reach">
            Contact <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </header>
    );
  return (
    <header
      className={home ? "mast overlay" : "mast"}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="wrap bar">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <svg
            viewBox="0 0 20 20"
            width="38"
            aria-hidden="true"
            shapeRendering="crispEdges"
          >
            <path
              fill="currentColor"
              d="M0 17v-3h2v-3h2V8h2V5h2V2h2v3h2v3h2V6h2v3h2v3h2v5z"
            />
            <path
              fill="#ffedbe"
              d="M5 11V9h2V6h1V4h2v3h1v2h2v2h-3V9H8v2zM14 12v-2h2v2z"
            />
          </svg>
          Josh the Journeyman
        </Link>
        <button
          className="menu"
          aria-label="Navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          aria-label="Main"
          className={open ? "expanded" : ""}
          onClick={() => setOpen(false)}
        >
          <Link href={home ? "/journeyman#work" : "/#work"}>Work</Link>
          <Link href={home ? "/journeyman#writing" : "/#writing"}>Writing</Link>
          <Link href="/about">About</Link>
          <Link href="#contact" className="contact-link">
            Get in touch <ArrowUpRight size={18} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
