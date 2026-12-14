import { readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import { client } from "./sanity";

export interface Article {
  title: string;
  slug: string;
  summary: string;
  markdown?: string;
}

// The checked-in articles keep local development usable without CMS credentials.
export const articles = cache(async (): Promise<Article[]> => {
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
});
