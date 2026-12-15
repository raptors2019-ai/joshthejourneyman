// app/about/page.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Josh | AI Enabler & Forward Deployed Builder",
  description:
    "Josh Singarayer helps teams adopt AI by building tools next to the people who use them, and measuring whether they work.",
};

export default function AboutPage() {
  return (
    <div className="reading about">
      <h1 className="text-4xl font-bold mb-8  text-blue-700">
        About Josh
      </h1>

      <section className="mb-12">
        <p className="text-lg mb-6 text-gray-600">
          Hi, I&apos;m Josh. I help teams actually use AI. My background is
          business analysis, and I&apos;m the AI Product Owner at Anju
          Software, a clinical-trial software company. In my first ten months,
          I&apos;ve looked for manual, repetitive work in sales, data
          operations, customer support and compliance, then designed, built and
          shipped tools to take it off people&apos;s plates.
        </p>
        <p className="text-lg mb-6 text-gray-600">
          A proposal generator cut proposal prep from an estimated 25 to 30
          minutes to a median of 1.2 minutes. A rebuilt mapping tool with
          AI-assisted suggestions raised weekly throughput by about a third,
          with 98% of its decisions standing unchanged in production. A support
          agent posts researched internal notes on new tickets, judged right or
          partly right 76% of the time by a blind judge, with zero unsafe
          notes.
        </p>
        <p className="text-lg mb-6 text-gray-600">
          Outside work I build with the newest models: a video editor where
          Grok, Claude and ChatGPT each have a job, and a guide that teaches
          non-technical people to work with Claude Code.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-4 text-blue-700">
          What I&apos;ve Learned Shipping AI
        </h2>
        <div className="space-y-6 text-gray-600">
          <div>
            <h3 className="font-semibold text-lg text-blue-700 mb-2">Drop your own solution when the evidence says so</h3>
            <p className="text-lg">
              I spent months on a research console for support reps. A
              116-ticket head-to-head showed the vendor&apos;s built-in assistant
              right or partly right 78% of the time against 45% for mine, and
              reps wanted one answer inside the tool they already use. I rebuilt
              around the vendor&apos;s assistant and kept my work for evaluation.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-blue-700 mb-2">Know when not to automate</h3>
            <p className="text-lg">
              Stakeholders asked whether confident suggestions could be approved
              automatically. Backtests never reached 95% precision, so the tool
              keeps a person on every decision and uses AI to pre-select. The
              share of terms the analyst had to search for by hand fell from 32%
              to 12%.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-blue-700 mb-2">Build on the seam</h3>
            <p className="text-lg">
              Instead of replacing a legacy data pipeline, I read its source,
              found exactly how it stored decisions, and built the new tool on
              the same tables. A risky platform rewrite became a contained tool
              swap.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-4 text-blue-700">
          Where It Started
        </h2>
        <p className="text-lg mb-6 text-gray-600">
          Before Anju, two side projects taught me what LLMs can and can&apos;t do:
        </p>
        <div className="space-y-6 text-gray-600">
          <div>
            <h3 className="font-semibold text-lg text-blue-700 mb-2">Chess tutor: Give it a question with an answer</h3>
            <p className="text-lg">
              I wanted an app that could explain why any chess move was good. It gave every move an explanation, but it wasn&apos;t a good teacher. Then I beat a language model at Connect Four and realized I was asking the model to do the thinking. I switched to checkmate puzzles, let the engine and code check each move, and left the model to explain it. <span className="italic">What I took from it: let each tool do the part it&apos;s good at.</span>
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-blue-700 mb-2">Hadith search: Show me where it came from</h3>
            <p className="text-lg">
              A friend wanted to search hadiths and trace every answer back to its source. I built an assistant that looks up the passages first, then writes its answer from what it found. Each hadith is stored whole with its reference attached, so anyone can check it. <span className="italic">What I took from it: getting the right source in front of the model matters more than which model you pick.</span>
            </p>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-4 text-blue-700">What I&apos;m Looking For</h2>
        <p className="text-lg mb-6 text-gray-600">
          AI enablement and forward deployed roles, where I can:
        </p>
        <ul className="list-disc list-outside pl-6 space-y-2 text-lg text-gray-600">
          <li>Work directly with the people and customers who will use what I build</li>
          <li>Get non-technical teams confident with AI agents like Claude Code</li>
          <li>Ship fast, then stay to measure and improve</li>
          <li>Be honest about what AI can and can&apos;t do yet</li>
        </ul>
      </section>

      <p className="text-lg  text-gray-600">
        If you&apos;re hiring for AI enablement, forward deployed or AI product
        roles, or want help getting your team to use AI, I&apos;d love to talk.
      </p>
    </div>
  );
}

export const revalidate = 300; // Revalidate every 5 minutes
