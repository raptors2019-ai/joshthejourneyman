// Approximate project windows from the first and last activity of the original
// repos (chesstutor, myislamrag + myislamragv2, math-tutor + math-tutor-2).
// These are deliberately separate from CMS publication dates.
export interface Experiment {
  kind: "onboarding" | "tooling" | "chess" | "math" | "retrieval";
  dates: string;
  title: string;
  intro: string;
  color: string;
  position: string;
  art?: string;
  /** Which section the interactive example follows. Defaults to the first. */
  demoAfter?: number;
  /** For articles in writing/. Sanity posts bring their own. */
  tools?: string[];
  video?: string;
  /** Link preview image. */
  cover?: string;
}

export const experiments = {
  "claude-for-a-creative-business": {
    kind: "onboarding",
    dates: "Jul–Nov 2026",
    title: "How an Artist Took Over Her Own Website and Business with Claude",
    intro:
      "I helped a friend move her art business off Squarespace. The part I’m proudest of is that she can now change the site, review the work and publish it herself.",
    color: "#b4205b",
    position: "left",
    art: "/fieldnotes.png",
  },
  "t3-code": {
    kind: "tooling",
    dates: "Nov–Dec 2026",
    title: "What Can I Build Now That I Couldn’t Six Months Ago?",
    intro:
      "Whenever a new model comes out, I revisit an idea I couldn’t quite pull off before. This time I wanted to see what I could build by getting my favourite AI tools to work together.",
    color: "#6936aa",
    position: "right",
    art: "/fieldnotes.png",
  },
  "ai-chess-tutor": {
    kind: "chess",
    dates: "Apr–May 2025 · Updated Dec 2026",
    title: "Building an AI Chess Tutor",
    intro:
      "In 2025, I built a tutor to explain the best move. In 2026, I built Habits Chess Coach to answer a question I keep asking after my own games. What should I practice next?",
    color: "#b93613",
    position: "left",
    demoAfter: 2,
    tools: ["React", "Vite", "Express", "Stockfish", "Postgres", "OpenAI"],
    video: "https://youtu.be/EJWNqiwB780",
    cover:
      "https://cdn.sanity.io/images/nwquiegj/production/f3c3b7041b37f470eb34c758a37dd06bd2af9967-1024x1536.png",
  },
  "ai-math-tutor-adaptive-learning": {
    kind: "math",
    dates: "Nov 2025",
    title: "Building an AI Math Tutor",
    intro:
      "When should a student move to the next lesson? I built a tutor that uses ten answers to decide what to practice next.",
    color: "#1457a1",
    position: "center",
    demoAfter: 2,
    tools: ["Next.js", "TypeScript", "Supabase", "Prisma", "Clerk", "OpenAI"],
    cover:
      "https://cdn.sanity.io/images/nwquiegj/production/d0d413df185426fe35556e56a350b52787d84bf0-1024x1024.png",
  },
  "building-a-reliable-islamic-ai-how-rag-solves-llm-hallucinations-with-hadith-data":
    {
      kind: "retrieval",
      dates: "Jun–Jul 2025",
      title: "Building a Hadith Search Tool",
      intro:
        "A friend wanted to trace every answer back to a source. I explored how retrieval could help an AI assistant find relevant passages and recognize when it came up empty.",
      color: "#17634d",
      position: "right",
      demoAfter: 2,
      tools: ["Next.js", "NestJS", "TypeScript", "Astra DB", "OpenAI"],
      video: "https://www.youtube.com/embed/pK9_UPUWeh4",
      cover:
        "https://cdn.sanity.io/images/nwquiegj/production/eafbe3a41476415da422d00e57efb91a86b219a4-1024x1024.png",
    },
} satisfies Record<string, Experiment>;
export function experimentFor(slug: string): Experiment | undefined {
  return Object.prototype.hasOwnProperty.call(experiments, slug)
    ? experiments[slug as keyof typeof experiments]
    : undefined;
}
