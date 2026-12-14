// Portfolio content. Work figures come from Josh's achievements fact base
// (claim IDs in comments). Keep the "estimated" wording on estimates, and do
// not add customer names, colleague names, prices or internal URLs.

export interface CaseStudy {
  name: string;
  team: string;
  problem: string;
  built: string;
  results: string[];
  stack: string[];
  note?: string;
}

export const anjuCaseStudies: CaseStudy[] = [
  {
    name: "Proposal Generator",
    team: "Sales & RevOps",
    problem:
      "Reps priced deals in a large Excel workbook, then hand-built a 20-page proposal with 100 fill-in fields and retyped figures into the CRM.",
    built:
      "A web app that reads the workbook reps already use, prices the deal from its own rates, and generates the proposal, SOW and services agreement, then updates the HubSpot deal.",
    results: [
      "Prep time from an estimated 25–30 min to a 1.2 min median", // HN-01
      "84 proposals generated; 79 CRM updates, 0 failures", // PG-01, PG-02
      "Working demo 4 days after the first commit", // PG-06
      "1,100+ automated tests, incl. word-for-word contract checks", // PG-11, PG-12
    ],
    stack: ["Next.js", "TypeScript", "HubSpot API", "exceljs", "docx"],
  },
  {
    name: "Mapping Studio",
    team: "Data Operations",
    problem:
      "A seven-year-old tool made an analyst hunt by hand for unmapped medical terms. The person who knew it had left.",
    built:
      "A replacement built on the same production tables, with a suggestion engine and a Claude pre-selection step. A human confirms every decision; every write has an undo script.",
    results: [
      "About 34% more strings mapped per week", // HN-04
      "98% of decisions still stand unchanged in production", // HN-06
      "Analyst keeps the top suggestion 84% of the time, up from 48%", // HN-07
      "Chose not to auto-approve: backtests never reached 95% precision", // MS-15
    ],
    stack: ["Next.js", "Claude (Azure AI Foundry)", "MySQL", "SQLite"],
  },
  {
    name: "Support Agent",
    team: "Customer Support",
    problem:
      "The first real reply to a support ticket took a median of 145 minutes, while the answer usually sat in past tickets and manuals.", // SA-05
    built:
      "A runner that researches each new ticket with Atlassian Rovo and posts a short, sourced internal note, checked by fixed safety rules and graded weekly by a blind judge.",
    results: [
      "76% of notes judged right or partly right by a blind judge", // SA-02
      "0 unsafe notes", // SA-03
      "Dropped my own retrieval tool after a 116-ticket test: 78% vs 45%", // SA-08
    ],
    stack: ["TypeScript", "Atlassian Rovo", "Jira API", "LLM-as-judge evals"],
    note: "Live pilot",
  },
  {
    name: "RFI Tool",
    team: "Sales & Security Reviews",
    problem:
      "Security questionnaires repeat the same questions, but answers lived in separate files and were copied in one at a time.",
    built:
      "Upload a questionnaire, and it extracts the questions, matches each to a library of 1,194 approved answers, and writes the picks back into the customer's own file.",
    results: [
      "88 of 88 test questions matched an answer", // RF-02
      "About 90% extraction accuracy on 17 hand-checked questionnaires", // RF-03
    ],
    stack: ["Next.js", "OpenAI embeddings", "PostgreSQL"],
  },
  {
    name: "Trust Center",
    team: "Compliance & Security",
    problem:
      "Customers asked the same security and compliance questions in every questionnaire and by email.",
    built:
      "A public trust page, first shipped in two days, then a company-wide version where every statement is tied to a source and a compliance review state.",
    results: [
      "385-row claims register, each claim sourced", // TC-03
      "95 statements signed off by 11 owners across IT, Compliance and product", // TC-04
    ],
    stack: ["Next.js", "WordPress"],
  },
];

export interface FeaturedProject {
  name: string;
  tagline: string;
  description: string;
  points: string[];
  stack: string[];
  href?: string;
}

export const featuredProjects: FeaturedProject[] = [
  {
    name: "Studio: automated event video editing",
    tagline: "Grok directs, Claude edits, ChatGPT reviews",
    description:
      "A local app that turns hundreds of event photos and clips into edited highlight videos. Start from a prompt, pin notes on the frame or chat, and the models produce new cuts to compare before rendering. Proven on a 900-item trip recap; next up is automating wedding video edits.",
    points: [
      "Three models with distinct jobs: creative direction, edit planning, and review of every version",
      "Media pipeline that dedupes 1,125 trip photos and videos down to 900 and catalogues them for about $9",
      "Remotion previews in the browser and renders the final 1080×1920 MP4",
    ],
    stack: ["Claude Code", "Grok", "ChatGPT / Codex", "Remotion", "Next.js", "ffmpeg"],
  },
  {
    name: "Claude Code for non-technical teams",
    tagline: "Onboarding people who don't code to AI agents",
    description:
      "An interactive slide deck that teaches Claude Code best practices to non-technical colleagues, from first install to a working spec-first workflow.",
    points: [
      "14 slides with copy-ready commands and keyboard navigation",
      "Built around the same spec-first habits I use to ship production tools",
    ],
    stack: ["Next.js", "Claude Code"],
    href: "https://github.com/raptors2019-ai/claude-code-guide",
  },
];

export const howIWork: { title: string; body: string }[] = [
  {
    title: "Start next to the user",
    body: "I sit with the person doing the work, find the manual, repetitive part, and ship a first version in days, not quarters.",
  },
  {
    title: "Spec-first with AI agents",
    body: "Every change starts from a written spec with acceptance criteria, built with Claude Code and proven with real output, not a claim that tests passed.",
  },
  {
    title: "Measure against a baseline",
    body: "Each tool reports its own usage. Every figure is labelled measured or estimated, and I say when a baseline was never timed.",
  },
  {
    title: "Human in the loop when it matters",
    body: "If evals don't support automation, AI pre-selects and a person decides. If a vendor's tool beats mine, I switch.",
  },
];

export const aiToolkit: string[] = [
  "Claude (Opus, Sonnet)",
  "Claude Code",
  "Azure AI Foundry",
  "OpenAI / Codex",
  "Grok",
  "Atlassian Rovo",
  "RAG & embeddings",
  "LLM-as-judge evals",
  "n8n",
  "Next.js / TypeScript",
];
