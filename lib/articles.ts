import { readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import { experiments, type Experiment } from "./experiments";
import { client } from "./sanity";

export interface Article {
  title: string;
  slug: string;
  summary: string;
  markdown?: string;
  techStack?: string[];
  videoUrl?: string;
}

// Homepage order, newest first. Articles live in source control alongside their interactive examples.
const essays = [
  "t3-code",
  "claude-for-a-creative-business",
  "ai-chess-tutor",
  "ai-math-tutor-adaptive-learning",
  "building-a-reliable-islamic-ai-how-rag-solves-llm-hallucinations-with-hadith-data",
] as const;
export const localArticle = cache(
  async (slug: string): Promise<Article | undefined> => {
    const key = essays.find((name) => name === slug);
    if (!key) return;
    const entry: Experiment = experiments[key];
    const markdown = await readFile(
      path.join(process.cwd(), "writing", key + ".md"),
      "utf8",
    );
    return {
      slug: key,
      title: entry.title,
      summary: entry.intro,
      markdown,
      techStack: entry.tools,
      videoUrl: entry.video,
    };
  },
);

// Posts that only exist in Sanity.
async function archive(): Promise<Article[]> {
  if (!client) return [];
  return client.fetch(
    '*[_type == "post" && defined(slug.current)] | order(featured desc) {title, "slug": slug.current, summary}',
  );
}

export const articles = cache(async (): Promise<Article[]> => {
  const posts = await archive();
  return [
    ...essays.map((slug) => ({
      slug,
      title: experiments[slug].title,
      summary: experiments[slug].intro,
    })),
    ...posts.filter((post) => !essays.some((name) => name === post.slug)),
  ];
});
