import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Plus } from "lucide-react";
import { articles } from "@/lib/articles";
import {
  aiToolkit,
  anjuCaseStudies,
  featuredProjects,
  howIWork,
} from "@/lib/portfolio";
import Valley from "@/components/nonui/Valley";

export const metadata = { robots: { index: false } };
export const revalidate = 300;

export default async function Home() {
  const posts = await articles();
  return (
    <>
      <section className="hero">
        <Valley />
        <div className="wrap intro">
          <p className="eyebrow">
            <span className="star" /> AI Enabler · Forward Deployed Builder
          </p>
          <h1>
            Josh
            <br />
            Singarayer
          </h1>
          <p className="pitch">
            I build AI tools alongside the people who use them, then measure
            what changes.
          </p>
          <div className="actions">
            <a className="primary" href="#work">
              Explore work <ArrowDown size={19} />
            </a>
            <a href="https://github.com/raptors2019-ai" aria-label="GitHub">
              <Github />
            </a>
            <a
              href="https://www.linkedin.com/in/joshuasingarayer/"
              aria-label="LinkedIn"
            >
              <Linkedin />
            </a>
          </div>
        </div>
      </section>

      <div className="journey">
        <section id="work" className="wrap chapter">
          <p className="eyebrow">01 / Side projects</p>
          <h2>Featured builds</h2>
          <div className="builds">
            {featuredProjects.map((project) => (
              <article key={project.name}>
                <div className="cover" aria-hidden="true">
                  <Image
                    src="/builds.png"
                    width={1254}
                    height={1254}
                    sizes="(max-width:800px) 90vw, 580px"
                    alt=""
                  />
                </div>
                <h3>{project.name}</h3>
                <p>{project.tagline}</p>
                <details>
                  <summary>
                    Build notes <Plus />
                  </summary>
                  <p>{project.description}</p>
                  <ul>
                    {project.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <small>{project.stack.join(" · ")}</small>
                  {project.href && (
                    <a className="source" href={project.href}>
                      View on GitHub <ArrowUpRight />
                    </a>
                  )}
                </details>
              </article>
            ))}
          </div>
        </section>
        <section className="wrap chapter">
          <p className="eyebrow">02 / Case studies</p>
          <h2>Shipped at Anju Software</h2>
          <p className="lead">
            In ten months so far as AI Product Owner, I’ve built 5+ tools for teams
            working in clinical trial software.
          </p>
          {anjuCaseStudies.map((item) => (
            <details className="case" key={item.name}>
              <summary>
                <h3>{item.name}</h3>
                <small>
                  {item.team}
                  {item.note && " · " + item.note}
                </small>
                <Plus />
              </summary>
              <div className="story">
                <div>
                  <p>{item.problem}</p>
                  <p>{item.built}</p>
                  <small>{item.stack.join(" · ")}</small>
                </div>
                <ul>
                  {item.results.map((result) => (
                    <li key={result}>{result}</li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </section>
        <section id="writing" className="wrap chapter">
          <p className="eyebrow">03 / Writing</p>
          <h2>Field notes</h2>
          {posts.map((post) => (
            <Link className="post" key={post.slug} href={"/posts/" + post.slug}>
              <div>
                <h3>{post.title}</h3>
                <p>{post.summary}</p>
              </div>
              <ArrowUpRight />
            </Link>
          ))}
        </section>
        <section className="wrap chapter">
          <p className="eyebrow">04 / Process</p>
          <h2>How I work</h2>
          <div className="methods">
            {howIWork.map((item) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
          <small>{aiToolkit.join(" · ")}</small>
          <Link className="source" href="/about">
            More about me <ArrowUpRight />
          </Link>
        </section>
      </div>
    </>
  );
}
