import { readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import { experiments } from "./experiments";
import { client } from "./sanity";

export interface Article {
  title: string;
  slug: string;
  summary: string;
  markdown?: string;
}

// Keep new essays in source control alongside their interactive examples.
const essays = ["claude-for-a-creative-business", "t3-code"] as const;
export const localArticle = cache(
  async (slug: string): Promise<Article | undefined> => {
    const key = essays.find((name) => name === slug);
    if (!key) return;
    const entry = experiments[key];
    const markdown = await readFile(
      path.join(process.cwd(), "writing", key + ".md"),
      "utf8",
    );
    return { slug: key, title: entry.title, summary: entry.intro, markdown };
  },
);

async function archive(): Promise<Article[]> {
  if (client) {
    return client.fetch(
      '*[_type == "post" && defined(slug.current)] | order(featured desc) {title, "slug": slug.current, summary}',
    );
  }
  return Promise.all(
    ["ChessTutor", "MathTutor_v2", "myIslamRAG"].map(async (file) => {
      const source = await readFile(
        path.join(process.cwd(), "sanityarticles", file + ".md"),
        "utf8",
      );
      const [title, slug, summary] = source
        .split("\n")
        .map((line) => line.slice(line.indexOf(":") + 1).trim());
      const markdown = source
        .split("Description:")
        .slice(1)
        .join("Description:")
        .trim()
        .replace(/^(?!#)([A-Z][^\n.!?]{1,95}[^\n.!?:])$/gm, "## $1")
        .replace(/^✓ /gm, "- ");
      return { title, slug, summary, markdown };
    }),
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
