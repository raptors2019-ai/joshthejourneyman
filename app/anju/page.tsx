import Contents from "./Contents";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import "./recap.css";

export const metadata = {
  title: "My 2026 at Anju · 10 months in | Josh Singarayer",
  description:
    "What I’ve built and learned in my first ten months as AI Product Owner at Anju, and my goals for 2027.",
  robots: { index: false },
};

const stories = [
  {
    id: "mapping",
    name: "Mapping Studio",
    title: "A new route through an old system",
    paragraphs: [
      "An analyst was searching by hand for matches between medical terms in a seven-year-old tool. Other systems depended on the decisions it recorded, so replacing it meant figuring out exactly where those decisions went.",
      "I traced a match through the code and found a way to give analysts a new workspace while keeping the existing data pipeline intact. In Mapping Studio, AI suggested matches, analysts made the final call and each decision informed future suggestions. The team mapped about 34% more terms per week.",
      "Within a quarter, I piloted Mapping Studio, deployed it and handed ownership over to the data operations team. They could make small changes themselves, which freed me to take on larger projects.",
    ],
    takeaway:
      "The best design decision I made was knowing what to leave alone. The best sign the handoff worked was that the team could keep improving the tool without me.",
  },
  {
    id: "proposals",
    name: "Proposal generator",
    title: "One interview led to two teams",
    paragraphs: [
      "I asked the sales team to walk me through the slowest part of preparing a proposal. The numbers were already in a spreadsheet. Reps still had to copy them into documents and type them into HubSpot again.",
      "I built a tool around the spreadsheet they knew. It generated the proposal, statement of work and services agreement, then updated the deal in HubSpot. Prep fell from an estimated 25–30 minutes to a measured median of 1.2 minutes.",
      "I adapted the tool for a second sales team. By year’s end, the tool had saved the team more than 50 hours. With pricing and proposal details recorded consistently in HubSpot, both teams had better data to study which deals moved forward and where to improve their sales process.",
    ],
    takeaway:
      "Before starting from scratch, I now ask who else has the same problem.",
  },
  {
    id: "trust",
    name: "Trust Center",
    title: "Giving customers one place to find answers",
    paragraphs: [
      "A few months into the role, I volunteered to build our first product Trust Center. We already had the security information customers kept asking for, but nobody owned the job of bringing it together.",
      "I used AI and the knowledge base I’d been building to gather the material. Then I tracked down the right reviewer for each claim, followed up on open questions and kept approvals moving. I deployed the site through IIS for the first time.",
      "Toward the end of the year, I brought those teams back together to expand the single-product site into a company-wide Trust Center. We repeated the review process across products, and I published the new version on our WordPress site.",
    ],
    takeaway:
      "Finding the information was the easy part. Getting it published took someone willing to follow up on every unanswered question.",
  },
  {
    id: "knowledge",
    name: "RFI tool",
    title: "From days to minutes",
    paragraphs: [
      "Every new request for information meant another round of searching for answers we’d already given. I built a knowledge base of approved responses and kept it current as new requests came in.",
      "The RFI tool matched incoming questions to that library and filled in the customer’s own questionnaire. Preparing a first pass went from days to minutes, so reviewers could get straight to the questions that needed their judgment.",
    ],
    takeaway:
      "Every answer we kept up to date made the next request easier to review.",
  },
  {
    id: "support",
    name: "Customer support",
    title: "What counted as a good answer?",
    paragraphs: [
      "I built an agent that worked with Rovo, the AI assistant in Jira, to search past support tickets and surface answers that met the customer care team’s criteria.",
      "The turning point came in weekly conversations with the reps. Together we picked real tickets and agreed on what an excellent answer looked like for each one. Those examples became our gold standard for testing.",
      "We compared approaches against the same examples, reviewed misses and added corrections to the next round of tests. When Rovo outperformed my own search tool, I switched.",
      "In the pilot, the agent drafted notes for about 20% of tickets. In a blind evaluation, 76% of the notes were judged correct or partly correct. No notes were flagged as unsafe.",
    ],
    takeaway:
      "The team’s examples gave me a way to tell whether each experiment actually made the answers better.",
  },
];

export default function Anju() {
  return (
    <article className="recap">
      <header className="recapHead">
        <div>
          <div className="rubric">2026 in review · AI Product Owner</div>
          <h1>
            My 2026
            <br />
            <em>at Anju</em>
          </h1>
          <p>
            “What takes the longest?” was one of the first questions I asked in
            interviews at Anju Software.
          </p>
        </div>
        <svg className="threads" viewBox="0 0 400 400" aria-hidden="true">
          <circle cx="200" cy="200" r="180" fill="#ff512b" />
          {Array.from({ length: 32 }, (_, i) => (
            <path
              key={i}
              d={`M ${15 + i * 4} 360 C ${30 + i * 5} ${55 + i * 4}, ${368 - i * 6} ${385 - i * 5}, ${385 - i * 4} 40`}
              stroke="#191915"
              fill="none"
              strokeWidth="1.8"
              style={{ animationDelay: i * 12 + "ms" }}
            />
          ))}
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={15 + i * 31} cy="360" r="5" fill="#191915" />
          ))}
        </svg>
      </header>
      <div className="byline rubric">
        <span>Josh Singarayer</span>
        <a href="#intro">
          Read the recap <ArrowDown size={15} />
        </a>
      </div>
      <div className="storyGrid">
        <Contents
          links={[
            ...stories.map((s, i) => ({
              id: s.id,
              label: `0${i + 1}  ${s.name}`,
            })),
            { id: "process", label: "Changing how we shipped" },
            { id: "enablement", label: "Helping other people build" },
            { id: "next", label: "My goals for 2027 ↗" },
          ]}
        />
        <div className="chapters" id="intro">
          <p>
            I’m ten months into my role as AI Product Owner. So far, I’ve
            worked on five{" "}
            <strong>major</strong> projects across sales, data operations,
            compliance and customer support. This is what I built this year and
            what I’m taking with me into the next one.
          </p>
          <p>
            Looking back on 2026, two moments stand out. The data operations
            team took over a tool I’d built and could make changes without me.
            Colleagues I’d helped get started with AI began coaching others. I’d
            started the year asking where people lost time. By December, I was
            just as interested in what they could do on their own.
          </p>
          {stories.map((s, i) => (
            <section id={s.id} key={s.id}>
              <div className="rubric">
                0{i + 1} &nbsp; / &nbsp; {s.name}
              </div>
              <h2>{s.title}</h2>
              {s.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="lessonLine">{s.takeaway}</p>
            </section>
          ))}
          <section id="process">
            <div className="rubric">Beyond the five projects</div>
            <h2>Changing how we shipped</h2>
            <p>
              AI helped us build working software faster, but compliance still
              required us to follow a development process designed long before
              we used AI. I wanted to shorten the time between a working
              prototype and a release.
            </p>
            <p>
              I helped rework our software development life cycle (SDLC) around
              an AI-first approach. We built the required reviews into the way
              we planned, developed and tested changes. That was our first step
              toward deploying more frequently while meeting our compliance
              obligations.
            </p>
          </section>
          <section id="enablement">
            <div className="rubric">AI enablement</div>
            <h2>Helping other people build</h2>
            <p>
              Alongside the product work, I ran workshops, held office hours and
              coached colleagues through their first automations. Our AI
              community grew to 80 members. Some of the people who showed their
              work in a company build contest went on to coach others.
            </p>
            <p className="lessonLine">
              I want to keep helping people build tools they can own, adapt and
              teach others to use.
            </p>
          </section>
          <section id="next">
            <div className="rubric">Looking ahead · 2027</div>
            <h2>My goals for 2027</h2>
            <p>
              In 2026, I learned how much a tool can improve when the people
              using it have a hand in shaping it. In 2027, I want to take that
              idea in three directions.
            </p>
            <h3>Build software that learns from use</h3>
            <p>
              I want to experiment with teams of AI agents that can follow a
              problem from the first sign of friction through to a tested fix.
              With access to the codebase, usage patterns and feedback, they
              could spot recurring problems, build and review changes, then
              check whether those changes helped. I want to see how much of that
              cycle they can own within clear limits, and where human judgment
              makes the biggest difference.
            </p>
            <h3>Help more people direct their own agents</h3>
            <p>
              I’d like to take the kind of coaching I did this year a step
              further. I want to help people turn their own expertise into
              instructions and examples an agent can learn from. The real test
              is whether a team can spot a poor result, adjust the way its
              agents work and see the improvement without waiting on me.
            </p>
            <h3>Bring AI into the physical world</h3>
            <p>
              I want to explore how AI can help people notice things in the
              physical world that are easy to miss. In a warehouse, for example,
              shelf sensors could help a team spot a mismatch between what’s on
              hand and what’s in the inventory system. In a workshop, a change
              in the sound of a machine could prompt someone to check it before
              it breaks down. I’d like to learn what makes a signal useful
              enough for someone to act on.
            </p>
            <p className="lessonLine">
              I’ll still start with the question I asked this year. What takes the
              longest, and what would you do with that time back?
            </p>
            <Link href="/#projects">
              Explore my independent builds <ArrowUpRight size={20} />
            </Link>
          </section>
        </div>
      </div>
    </article>
  );
}
