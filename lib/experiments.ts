// Approximate project windows from the first and last activity of the original
// repos (chesstutor, myislamrag + myislamragv2, math-tutor + math-tutor-2).
// These are deliberately separate from CMS publication dates.
export const experiments = {
  "claude-for-a-creative-business": {
    kind: "onboarding",
    dates: "Jul–Nov 2026",
    title: "Helping a Creative Business Owner Get Started with Claude",
    intro:
      "My friend Saphera wanted to run her business and share her work. We started with tasks she knew by heart, from sending an invoice to updating her portfolio.",
    color: "#b4205b",
    position: "left",
    art: "/fieldnotes.png",
  },
  "t3-code": {
    kind: "tooling",
    dates: "Dec 2026",
    title: "Getting More Out of My AI Subscriptions with T3 Code",
    intro:
      "How I’m using one workspace to experiment with Claude Code and Codex, compare designs and put a second agent to work on review.",
    color: "#6936aa",
    position: "right",
    art: "/fieldnotes.png",
  },
  "ai-chess-tutor": {
    kind: "chess",
    dates: "Apr–May 2025",
    title: "Building an AI Chess Tutor",
    intro:
      "I wanted AI to explain any chess move. The tutor became more useful when I gave it a smaller problem with an answer I could check.",
    color: "#b93613",
    position: "left",
  },
  "ai-math-tutor-adaptive-learning": {
    kind: "math",
    dates: "Nov 2025",
    title: "Building an AI Math Tutor",
    intro:
      "When should a student move to the next lesson? I built a tutor that uses ten answers to decide what to practice next.",
    color: "#1457a1",
    position: "center",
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
    },
} as const;
export type Experiment = (typeof experiments)[keyof typeof experiments];
export function experimentFor(slug: string): Experiment | undefined {
  return Object.prototype.hasOwnProperty.call(experiments, slug)
    ? experiments[slug as keyof typeof experiments]
    : undefined;
}
