import { readFile } from "node:fs/promises";
import path from "node:path";
// app/posts/[slug]/page.tsx
import { client, urlFor } from "@/lib/sanity";
import { notFound } from "next/navigation"; // Add this import
import { experimentFor } from "@/lib/experiments";
import "./writing.css";

import { articles, localArticle } from "@/lib/articles";
import { PortableTextBlock } from "@portabletext/types";
import PostContent from "@/components/nonui/PostContent";

export interface Post {
  title: string;
  slug: { current: string; _type: "slug" };
  summary?: string;
  markdown?: string;
  habitsUpdate?: string;
  description: PortableTextBlock[];
  videoUrl?: string;
  techStack?: string[];
  problem?: string;
  hypothesis?: string;
  learnings?: string[];
  thumbnail?: {
    asset: {
      _ref: string;
    };
    alt?: string;
    crop?: { top: number; bottom: number; left: number; right: number };
    hotspot?: { x: number; y: number; height: number; width: number };
  };
}

// Ensure the return type of getPost is explicitly a Promise that resolves to Post or null
async function getPost(slug: string): Promise<Post | null> {
  const local = await localArticle(slug);
  if (local || !client) {
    const article =
      local ?? (await articles()).find((item) => item.slug === slug);
    return article
      ? { ...article, slug: { current: slug, _type: "slug" }, description: [] }
      : null;
  }
  const query = `*[_type == "post" && slug.current == $slug][0] {
    title,
    summary,
    description,
    videoUrl,
    techStack,
    problem,
    hypothesis,
    learnings,
    thumbnail,
    slug // Ensure slug is fetched if needed for other parts of the post object
  }`;
  const post: Post | null = await client.fetch(query, { slug });
  return post;
}

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return (await articles()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params: paramsPromise,
}: {
  params: Promise<{ slug: string }>;
}) {
  const params = await paramsPromise;
  const post = await getPost(params.slug);
  if (!post) return { title: "Post Not Found" };
  const experiment = experimentFor(post.slug.current);
  return {
    title: `${experiment?.title ?? post.title} | Josh's Portfolio`,
    description:
      experiment?.intro ?? post.summary ?? "A project by Josh Singarayer",
    openGraph: {
      title: experiment?.title ?? post.title,
      description: experiment?.intro ?? post.summary,
      images: experiment?.cover
        ? [{ url: experiment.cover }]
        : post.thumbnail
          ? [{ url: urlFor(post.thumbnail).url() }]
          : [],
    },
  };
}

export default async function PostPage({
  params: paramsPromise,
}: {
  params: Promise<{ slug: string }>;
}) {
  const params = await paramsPromise;
  const post = await getPost(params.slug);

  if (!post) {
    notFound(); // Use this to trigger 404 instead of custom message
  }

  const posts = await articles();
  const index = posts.findIndex((item) => item.slug === post.slug.current);
  const next = posts.length > 1 ? posts[(index + 1) % posts.length] : undefined;
  const habitsUpdate =
    post.slug.current === "ai-chess-tutor"
      ? await readFile(
          path.join(process.cwd(), "writing", "chess-2026.md"),
          "utf8",
        )
      : undefined;
  return <PostContent post={{ ...post, habitsUpdate }} next={next} />;
}

export const revalidate = 300;
