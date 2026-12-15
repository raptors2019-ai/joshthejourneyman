import { email, emailLink } from "@/lib/contact";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { articles } from "@/lib/articles";
import { anjuCaseStudies, featuredProjects } from "@/lib/portfolio";
import Stage from "./Stage";
import "./concepts.css";

export default async function Portfolio({
  theme,
}: {
  theme: "edition" | "signal";
}) {
  const posts = await articles();
  const paper = theme === "edition";
  return (
    <div className={"concept " + theme}>
      <Stage paper={paper} />
      <div className="index" id="projects">
        <h2>
          {paper ? "Selected work" : "Project archive"} <sup>07</sup>
        </h2>
        {[...featuredProjects, ...anjuCaseStudies].map((project, index) => (
          <details key={project.name}>
            <summary>
              <span>0{index + 1}</span>
              <h3>{project.name}</h3>
              <span>{"team" in project ? project.team : "Independent"}</span>
              <Plus />
            </summary>
            <div className="entry">
              {"problem" in project ? (
                <>
                  <p>{project.problem}</p>
                  <p>{project.built}</p>
                </>
              ) : (
                <p>{project.description}</p>
              )}
              <ul>
                {("points" in project ? project.points : project.results).map(
                  (point) => (
                    <li key={point}>{point}</li>
                  ),
                )}
              </ul>
              {"href" in project && (
                <a href={project.href}>View on GitHub <span aria-hidden="true">↗</span></a>
              )}
              <p>{project.stack.join(" · ")}</p>
            </div>
          </details>
        ))}
        <h2 id="notes">
          Writing <sup>0{posts.length}</sup>
        </h2>
        {posts.map((post) => (
          <a className="essay" href={"/posts/" + post.slug} key={post.slug}>
            <h3>{post.title}</h3>
            <ArrowUpRight />
          </a>
        ))}
        <div id="reach">
          <h2>Get in touch</h2>
          <a href={emailLink}>{email} <span aria-hidden="true">↗</span></a>
          <a href="https://github.com/raptors2019-ai">GitHub <span aria-hidden="true">↗</span></a>
          <a href="https://www.linkedin.com/in/joshuasingarayer/">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="versions">
          <Link href="/journeyman">Journeyman</Link>
          <a href="/edition">Edition</a>
          <a href="/signal">Signal</a>
        </div>
      </div>
    </div>
  );
}
