import type { ReactNode } from "react";

// Small illustrated stand-ins for everyday footage.
const art = {
  cake: (
    <>
      <path fill="#ff7148" d="M0 0h160v120H0z" />
      <path fill="#bb4350" d="M0 92h160v28H0z" />
      <path fill="#fff1dc" d="M38 60h84v38H38z" />
      <path
        fill="#ffcb76"
        d="M38 60h84v10q-7 10-14 0-7 10-14 0-7 10-14 0-7 10-14 0-7 10-14 0-7 10-14 0z"
      />
      <path d="M58 60V40M80 60V36M102 60V40" stroke="#392e50" strokeWidth="5" />
      <path
        fill="#ffe9a8"
        d="M58 20q9 12 0 18-9-6 0-18zM80 16q9 12 0 18-9-6 0-18zM102 20q9 12 0 18-9-6 0-18z"
      />
    </>
  ),
  hoop: (
    <>
      <path fill="#3f63d8" d="M0 0h160v120H0z" />
      <path fill="#fff6e9" d="M38 12h84v54H38z" />
      <path d="M62 30h36v26H62z" fill="none" stroke="#ff7148" strokeWidth="4" />
      <path
        d="M60 66l8 36m32-36l-8 36M72 66l12 34m4-34L76 100"
        stroke="#fff6e9"
        strokeWidth="3"
        fill="none"
      />
      <path d="M54 66h52" stroke="#ff7148" strokeWidth="7" />
      <circle cx="124" cy="34" r="17" fill="#ff9a4d" />
      <path
        d="M107 34h34M124 17v34"
        stroke="#392e50"
        strokeWidth="2.5"
        fill="none"
      />
    </>
  ),
  pan: (
    <>
      <path fill="#ffcb76" d="M0 0h160v120H0z" />
      <path d="M108 70l44 24" stroke="#392e50" strokeWidth="12" />
      <circle cx="74" cy="62" r="44" fill="#392e50" />
      <circle cx="74" cy="62" r="35" fill="#55466f" />
      <path
        fill="#fff6e9"
        d="M50 58q4-22 26-18 26-2 24 20 2 22-24 22-30 0-26-24z"
      />
      <circle cx="76" cy="60" r="10" fill="#ff9a4d" />
    </>
  ),
  laugh: (
    <>
      <path fill="#8d6bd8" d="M0 0h160v120H0z" />
      <path fill="#ffcb76" d="M40 120q4-28 40-28t40 28z" />
      <path fill="#2b1d33" d="M46 62q-4-36 34-36t34 36v30H46z" />
      <circle cx="80" cy="64" r="28" fill="#e9a77f" />
      <path
        fill="#2b1d33"
        d="M52 60q4-26 28-26t28 26q-18-2-28-14-10 12-28 14z"
      />
      <path fill="#ff7148" d="M80 2l16 30H64z" />
      <path
        d="M63 63q5-6 10 0m14 0q5-6 10 0"
        stroke="#2b1d33"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path fill="#7c2738" d="M66 72h28q-2 16-14 16T66 72z" />
      <path fill="#fff" d="M68 72h24v4H68z" />
    </>
  ),
  dog: (
    <>
      <path fill="#7fc6a0" d="M0 0h160v120H0z" />
      <path fill="#4f9a78" d="M0 94h160v26H0z" />
      <path fill="#f5e3c8" d="M50 120q0-30 30-30t30 30z" />
      <path fill="#f5e3c8" d="M52 34h56v34q0 30-28 30T52 68z" />
      <path
        fill="#8a5a3c"
        d="M54 32q-22 4-16 40 14 2 18-16zM106 32q22 4 16 40-14 2-18-16z"
      />
      <circle cx="69" cy="54" r="4" fill="#2b1d33" />
      <circle cx="91" cy="54" r="4" fill="#2b1d33" />
      <path fill="#2b1d33" d="M72 66h16l-8 9z" />
      <path fill="#ff7b8a" d="M75 80h10v10q-5 6-10 0z" />
    </>
  ),
  sunset: (
    <>
      <path fill="#ff9a6b" d="M0 0h160v120H0z" />
      <circle cx="80" cy="64" r="28" fill="#ffe09a" />
      <path fill="#b7506d" d="M0 66l34-22 30 22 34-26 62 30v50H0z" />
      <path fill="#392e50" d="M0 84h160v36H0z" />
      <path
        d="M58 94h44M66 104h28M72 113h16"
        stroke="#ffe09a"
        strokeWidth="4"
      />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type Shot = keyof typeof art;

export function ClipArt({ shot }: { shot: Shot }) {
  return (
    <svg
      className="clipArt"
      viewBox="0 0 160 120"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {art[shot]}
    </svg>
  );
}
