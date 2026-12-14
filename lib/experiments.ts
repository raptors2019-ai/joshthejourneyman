// Approximate project windows from the first and last activity of the original
// repos (chesstutor, myislamrag + myislamragv2, math-tutor + math-tutor-2).
// These are deliberately separate from CMS publication dates.
export const experiments = {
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
