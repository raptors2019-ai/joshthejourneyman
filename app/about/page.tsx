// app/about/page.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Josh | AI Enabler & Forward Deployed Builder",
  description:
    "Josh Singarayer helps teams adopt AI by building tools next to the people who use them, and measuring whether they work.",
};

export default function AboutPage() {
  return (
    <div className="container mx-auto py-12 px-4 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8 text-center text-blue-700">
        About Me
      </h1>

      <section className="mb-12">
        <p className="text-lg mb-6 text-gray-600">
          Hi, I&apos;m Josh. I help teams actually use AI. My background is
          business analysis, and in 2026 I was AI Product Owner at Anju
          Software, a clinical-trial software company. Over ten months I found
          manual, repetitive work in sales, data operations, customer support
          and compliance, then designed, built, shipped and ran the tools that
          removed it.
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
            <p className="font-semibold text-lg text-blue-700 mb-2">Drop your own solution when the evidence says so</p>
            <p className="text-lg">
              I spent months on a research console for support reps. A
              116-ticket head-to-head showed the vendor&apos;s built-in assistant
              right or partly right 78% of the time against 45% for mine, and
              reps wanted one answer inside the tool they already use. I rebuilt
              around the vendor&apos;s assistant and kept my work for evaluation.
            </p>
          </div>
          <div>
            <p className="font-semibold text-lg text-blue-700 mb-2">Know when not to automate</p>
            <p className="text-lg">
              Stakeholders asked whether confident suggestions could be approved
              automatically. Backtests never reached 95% precision, so the tool
              keeps a person on every decision and uses AI to pre-select. The
              share of terms the analyst had to search for by hand fell from 32%
              to 12%.
            </p>
          </div>
          <div>
            <p className="font-semibold text-lg text-blue-700 mb-2">Build on the seam</p>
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
            <p className="font-semibold text-lg text-blue-700 mb-2">ChessTutor: Learning LLM Limitations</p>
            <p className="text-lg mb-4">
              My initial hypothesis was bold: &quot;LLMs can explain why any chess move is good.&quot; I built an app that took any chess position and generated explanations using OpenAI and Stockfish. But user feedback revealed a fundamental flaw—LLMs predict text, they don&apos;t think strategically. A move&apos;s value in chess is tied to long-term plans and reactions that LLMs struggle to articulate. This failure was the breakthrough. Instead of fighting the limitation, I pivoted: focus on constrained domains (chess puzzles with a single verifiable goal: checkmate). The result? A more focused, valuable learning tool. <span className="italic">Key lesson: Understand your technology&apos;s true capabilities, not the hype.</span>
            </p>
          </div>
          <div>
            <p className="font-semibold text-lg text-blue-700 mb-2">MyIslamRAG: Solving Hallucinations with Architecture</p>
            <p className="text-lg">
              A friend needed a tool to find Islamic guidance with zero hallucinations. This led me to Retrieval-Augmented Generation (RAG)—a technique that grounds LLMs in verified data. I built a full-stack pipeline: scrape Hadith data, embed with OpenAI, store in a vector database, and feed retrieved results to the LLM with strict prompts. My first hypothesis (direct embeddings work) failed—query accuracy was 60%. But transforming queries with an LLM before searching boosted accuracy by 40%. <span className="italic">Key lesson: Data architecture and prompt engineering matter more than raw model power.</span>
            </p>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-4 text-blue-700">What I&apos;m Looking For</h2>
        <p className="text-lg mb-6 text-gray-600">
          AI enablement and forward deployed roles, where I can:
        </p>
        <ul className="list-disc list-inside space-y-2 text-lg text-gray-600">
          <li>Work directly with the people and customers who will use what I build</li>
          <li>Get non-technical teams confident with AI agents like Claude Code</li>
          <li>Ship fast, then stay to measure and improve</li>
          <li>Be honest about what AI can and can&apos;t do yet</li>
        </ul>
      </section>

      <p className="text-lg text-center text-gray-600">
        If you&apos;re hiring for AI enablement, forward deployed or AI product
        roles, or want help getting your team to use AI, I&apos;d love to talk.
      </p>
    </div>
  );
}

export const revalidate = 300; // Revalidate every 5 minutes
