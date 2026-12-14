import { PortableText, toPlainText } from "@portabletext/react";
import Link from "next/link";
import Markdown from "react-markdown";
import type { Post } from "@/app/posts/[slug]/page";
import type { Article } from "@/lib/articles";
import { experimentFor } from "@/lib/experiments";
import { ExperimentArt } from "./ExperimentArt";
import { ExperimentDemo } from "./ExperimentDemo";

export default function PostContent({
  post,
  next,
}: {
  post: Post;
  next?: Article;
}) {
  const experiment = experimentFor(post.slug.current);
  const title = experiment?.title ?? post.title;
  const video = post.videoUrl?.match(
    /(?:youtu\.be\/|embed\/|[?&]v=)([\w-]{11})/,
  )?.[1];
  const blocks = post.description ?? [];
  const sections: {
    title: string;
    markdown?: string;
    blocks: Post["description"];
  }[] = [{ title: "", blocks: [] }];
  for (const block of blocks) {
    if (block.style === "h2")
      sections.push({ title: toPlainText(block), blocks: [] });
    else sections[sections.length - 1].blocks.push(block);
  }
  if (post.markdown) {
    const [opening, ...parts] = post.markdown.split(/^## /m);
    sections[0].markdown = opening;
    for (const part of parts) {
      const [heading, ...body] = part.split("\n");
      sections.push({ title: heading, markdown: body.join("\n"), blocks: [] });
    }
  }
  const words = (post.markdown ?? toPlainText(blocks))
    .trim()
    .split(/\s+/).length;
  return (
    <article
      className="journal"
      style={
        { "--tone": experiment?.color ?? "#a83013" } as React.CSSProperties
      }
    >
      <Link className="journalMeta" href="/#writing">
        ← All writing
      </Link>
      <header>
        <div>
          <div className="journalMeta">
            {experiment && <>Project · {experiment.dates} &nbsp; / &nbsp; </>}
            {Math.ceil(words / 220)} min read
          </div>
          <h1>{title}</h1>
          <p>{experiment?.intro ?? post.summary}</p>
        </div>
        {experiment && <ExperimentArt experiment={experiment} large />}
      </header>
      <div className="journalBody">
        <aside>
          <div className="journalMeta">In this article</div>
          {sections.map(
            (section, i) =>
              section.title && (
                <a key={i} href={"#part-" + i}>
                  {section.title}
                </a>
              ),
          )}
          {experiment && <a href="#example">Interactive example ↗</a>}
          {video && <a href="#demo">Video demo ↗</a>}
          {post.techStack?.length ? (
            <details>
              <summary>Tools used</summary>
              {post.techStack.join(" · ")}
            </details>
          ) : null}
        </aside>
        <div className="proseBody">
          {sections.map(({ title: heading, blocks, markdown }, i) => (
            <div key={i}>
              {heading && <h2 id={"part-" + i}>{heading}</h2>}
              {markdown ? (
                <Markdown>{markdown}</Markdown>
              ) : (
                <PortableText value={blocks} />
              )}
              {experiment && i === Math.min(1, sections.length - 1) && (
                <div id="example">
                  <ExperimentDemo kind={experiment.kind} />
                </div>
              )}
              {video && i === Math.min(3, sections.length - 1) && (
                <figure id="demo">
                  <iframe
                    src={"https://www.youtube-nocookie.com/embed/" + video}
                    title={title + " demo"}
                    loading="lazy"
                    allowFullScreen
                  />
                  <figcaption className="journalMeta">
                    Project demo ·{" "}
                    <a href={"https://youtu.be/" + video}>
                      Watch on YouTube ↗
                    </a>
                  </figcaption>
                </figure>
              )}
            </div>
          ))}
          {post.problem || post.hypothesis || post.learnings?.length ? (
            <details className="notesBox">
              <summary>Project notes</summary>
              {post.problem && (
                <>
                  <h3>Problem</h3>
                  <p>{post.problem}</p>
                </>
              )}
              {post.hypothesis && (
                <>
                  <h3>Hypothesis</h3>
                  <p>{post.hypothesis}</p>
                </>
              )}
              {post.learnings?.length ? (
                <>
                  <h3>Key lessons</h3>
                  <ul>
                    {post.learnings.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              ) : null}
            </details>
          ) : null}
          {next && (
            <Link className="nextEssay" href={"/posts/" + next.slug}>
              <span className="journalMeta">Next article ↗</span>
              {experimentFor(next.slug)?.title ?? next.title}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
