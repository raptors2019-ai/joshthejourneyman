import { experimentFor } from "@/lib/experiments";
import { ExperimentArt } from "@/components/nonui/ExperimentArt";
import { emailLink, resumeLink } from "@/lib/contact";
import Link from "next/link";
import Stage from "@/components/concepts/Stage";
import Showcase from "@/components/concepts/Showcase";
import { articles } from "@/lib/articles";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import "@/components/concepts/concepts.css";
import "./edition.css";

export const revalidate = 300;
const outcomes = [
  {
    figure: "1.2",
    unit: "min",
    title: "A faster proposal",
    text: "Sales reps used to spend an estimated 25–30 minutes preparing a proposal. With the new tool, median prep time fell to 1.2 minutes.",
  },
  {
    figure: "34",
    unit: "%",
    title: "More terms mapped each week",
    text: "An analyst could map about a third more medical terms with AI suggestions. They kept the final say on every decision.",
  },
  {
    figure: "98",
    unit: "%",
    title: "Decisions that held up",
    text: "Of the mapping decisions made with the new tool, 98% remained unchanged in production.",
  },
];
export default async function Home() {
  const posts = await articles();
  return (
    <div className="concept edition publication">
      <Stage paper />
      <section id="work" className="year">
        <div className="annual">
          <div className="yearTitle">
            <div className="caption">01 &nbsp; / &nbsp; 2026 in review</div>
            <h2>
              My 2026
              <br />
              at <em>Anju.</em>
            </h2>
            <p>
              I’m the AI Product Owner at Anju Software. Ten months in, here’s
              what I’ve built and learned so far, working alongside sales, data
              operations, support and compliance teams.
            </p>
            <div className="tally">
              <span>
                <b>10</b> months so far
              </span>
              <span>
                <b>5+</b> tools shipped
              </span>
              <span>
                <b>4</b> teams
              </span>
            </div>
            <Link className="readRecap" href="/anju">
              Read my 2026 review <ArrowUpRight size={19} />
            </Link>
          </div>
          <div className="figures">
            {outcomes.map(({ figure, unit, title, text }) => (
              <article key={title}>
                <div className="stat">
                  {figure}
                  <i>{unit}</i>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="lesson">
          <span className="caption">What I learned</span>
          <p>
            Sometimes a suggestion is enough. When the model couldn’t reliably
            approve a match, I let it narrow the options and left the decision
            with the analyst.
          </p>
        </div>
      </section>
      <section id="projects" className="folio">
        <div className="caption">02 &nbsp; / &nbsp; Independent projects</div>
        <h2>
          Selected <em>builds.</em>
        </h2>
        <Showcase />
      </section>
      <section id="writing" className="folio">
        <div className="caption">
          03 &nbsp; / &nbsp; Experiments &amp; lessons
        </div>
        <h2>
          Writing<em>.</em>
        </h2>
        {posts.map((post) => {
          const experiment = experimentFor(post.slug);
          return (
            <Link
              className="essay"
              href={"/posts/" + post.slug}
              key={post.slug}
            >
              {experiment && <ExperimentArt experiment={experiment} />}
              <div>
                {experiment && (
                  <div className="caption" style={{ color: experiment.color }}>
                    Project · {experiment.dates}
                  </div>
                )}
                <h3>{experiment?.title ?? post.title}</h3>
                <p>{experiment?.intro ?? post.summary}</p>
              </div>
              <ArrowUpRight />
            </Link>
          );
        })}
      </section>
      <section id="reach" className="folio">
        <div className="caption">04 &nbsp; / &nbsp; About &amp; contact</div>
        <h2>
          Let’s <em>talk.</em>
        </h2>
        <p>
          I started in business analysis. Today I build AI products and teach
          teams how to use them. I’m interested in AI enablement, product and
          forward deployed roles where I can work directly with users.
        </p>
        <div className="contactActions">
          <a href={emailLink}>Email Josh <span aria-hidden="true">↗</span></a>
          <a href="https://www.linkedin.com/in/joshuasingarayer/">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <a href="https://github.com/raptors2019-ai">GitHub <span aria-hidden="true">↗</span></a>
          <a href={resumeLink}>Request résumé <span aria-hidden="true">↗</span></a>
        </div>
        <div className="colophon caption">
          <span>© 2026 Josh Singarayer</span>
          <a href="#top">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </section>
    </div>
  );
}
