import Image from "next/image";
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
  // The technical detail sits in a collapsed section after the story.
  const buildNotes =
    sections[sections.length - 1].title === "How it’s built"
      ? sections.pop()?.markdown
      : undefined;
  const habitsUpdate = post.habitsUpdate;
  const words = [post.markdown ?? toPlainText(blocks), habitsUpdate ?? ""]
    .join(" ")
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
        <aside aria-label="In this article">
          <div className="journalMeta">In this article</div>
          {habitsUpdate && (
            <>
              <a href="#habits">2026 · Habits Chess Coach</a>
              <a href="#original">2025 · The original tutor</a>
            </>
          )}
          {sections.map(
            (section, i) =>
              section.title && (
                <a key={i} href={"#part-" + i}>
                  {section.title}
                </a>
              ),
          )}
          {experiment && <a href="#example">Interactive example <span aria-hidden="true">↗</span></a>}
          {video && <a href="#demo">Video demo <span aria-hidden="true">↗</span></a>}
          {post.techStack?.length ? (
            <details>
              <summary>Tools used</summary>
              {post.techStack.join(" · ")}
            </details>
          ) : null}
        </aside>
        <div className="proseBody">
          {habitsUpdate && (
            <>
              <section className="habitsUpdate">
                <span className="journalMeta">December 2026 update</span>
                <h2 id="habits">The chess coach I use after I play</h2>
                <Markdown>{habitsUpdate}</Markdown>
                <figure>
                  <Image
                    src="/habits.png"
                    alt="Habits puzzle trainer showing the first of ten back-rank mate puzzles"
                    width={1200}
                    height={762}
                    sizes="(max-width: 850px) 89vw, 760px"
                  />
                  <figcaption className="journalMeta">
                    Habits Chess Coach · Practicing a back-rank mate
                  </figcaption>
                </figure>
              </section>
              <h2 id="original">The original experiment</h2>
              <p className="journalMeta">April–May 2025 · ChessTutor</p>
            </>
          )}
          {sections.map(({ title: heading, blocks, markdown }, i) => (
            <div key={i}>
              {heading && <h2 id={"part-" + i}>{heading}</h2>}
              {markdown ? (
                <Markdown>{markdown}</Markdown>
              ) : (
                <PortableText value={blocks} />
              )}
              {experiment?.kind === "onboarding" && (i === 0 || i === 2) && (
                <figure className="saphShot">
                  <a href="https://www.sapherapeters.com/">
                    <Image
                      src={i === 0 ? "/saph-home.webp" : "/saph-grid.webp"}
                      alt={
                        i === 0
                          ? "Saphera Peters’ homepage with illustrated project cards pinned across the page"
                          : "Saph’s portfolio grid with a chosen sequence of illustrations and filters for each type of work"
                      }
                      width={1440}
                      height={990}
                      sizes="(max-width: 760px) 90vw, 760px"
                    />
                  </a>
                  <figcaption>
                    {i === 0
                      ? "Saph’s homepage opens with a handful of featured projects."
                      : "The grid she planned, live on her site. Each piece stays where she put it."}{" "}
                    <a href="https://www.sapherapeters.com/">
                      Visit Saphera Peters’ portfolio <span aria-hidden="true">↗</span>
                    </a>
                  </figcaption>
                </figure>
              )}
              {experiment && i ===
                Math.min(
                  experiment.demoAfter ?? 1,
                  sections.length - 1,
                ) && (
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
                      Watch on YouTube <span aria-hidden="true">↗</span>
                    </a>
                  </figcaption>
                </figure>
              )}
            </div>
          ))}
          {buildNotes && (
            <details className="notesBox">
              <summary>How it’s built</summary>
              <Markdown>{buildNotes}</Markdown>
            </details>
          )}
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
              <span className="journalMeta">Next article <span aria-hidden="true">↗</span></span>
              {experimentFor(next.slug)?.title ?? next.title}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
