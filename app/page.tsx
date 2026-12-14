// app/page.tsx
import { client } from "@/lib/sanity";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Github, Linkedin, Mail } from "lucide-react";
import { Suspense } from "react";
import ProjectGrid from "@/components/nonui/ProjectGrid";

import TypingEffect from "@/components/nonui/TypingEffect";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import {
  aiToolkit,
  anjuCaseStudies,
  featuredProjects,
  howIWork,
} from "@/lib/portfolio";

// Updated query to include featured field and sort by featured status
async function getPosts() {
  const query = `*[_type == "post"] | order(featured desc) {
    title,
    slug,
    summary,
    description,
    videoUrl,
    techStack,
    featured,
    thumbnail
  }`;
  return client.fetch(query);
}

export default async function Home() {
  const posts = await getPosts();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero/About Section */}
      <section className="py-12 md:py-24 bg-gradient-to-b from-blue-100 to-blue-50">
        <div className="container mx-auto px-4 text-center">
          <Avatar className="mx-auto h-24 w-24 md:h-32 md:w-32 mb-4 rounded-full bg-gradient-to-br from-blue-700 to-blue-900 border-4 border-blue-200 shadow-xl shadow-blue-500/20">
            <AvatarImage
              src="/jslogo.png"
              alt="Joshua Singarayer profile picture"
            />
            <AvatarFallback className="text-white font-bold text-4xl">
              JS
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col md:flex-row flex-wrap justify-center items-center gap-2 mb-4">
            <h1 className="text-4xl font-bold text-blue-700">
              Hi, I&apos;m Josh.
            </h1>
            <TypingEffect /> {/* Stacks on mobile, inline on md+ */}
          </div>
          <p className="text-xl font-semibold text-blue-800 mb-4">
            AI Enabler · Forward Deployed Builder
          </p>
          <p className="text-lg mb-4 max-w-2xl mx-auto text-gray-600">
            I help teams actually use AI. I sit next to the people doing the
            work, find the manual parts, and ship tools they use every week,
            then measure whether they worked.
          </p>
          <p className="text-base mb-6 max-w-2xl mx-auto text-gray-600">
            Most recently AI Product Owner at Anju Software, where I built five
            AI and automation tools for sales, data operations, support and
            compliance in ten months. Looking for AI enablement and forward
            deployed roles.
          </p>
          <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
            {aiToolkit.map((tool) => (
              <Badge
                key={tool}
                variant="outline"
                className="bg-white border-blue-200 text-blue-700"
              >
                {tool}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Featured builds */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="text-3xl font-bold mb-2 text-center text-blue-700">
            Featured Builds
          </h2>
          <p className="text-center text-gray-600 mb-8">
            Recent work with the newest models and agents.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {featuredProjects.map((p) => (
              <div
                key={p.name}
                className="rounded-xl border-2 border-blue-200 bg-white p-6 shadow-lg"
              >
                <p className="text-sm font-semibold uppercase tracking-wide text-blue-500">
                  {p.tagline}
                </p>
                <h3 className="text-2xl font-bold text-blue-700 mt-1 mb-3">
                  {p.name}
                </h3>
                <p className="text-gray-600 mb-4">{p.description}</p>
                <ul className="list-disc pl-5 space-y-1 text-gray-600 mb-4">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <Badge key={t} className="bg-blue-100 text-blue-800">
                      {t}
                    </Badge>
                  ))}
                </div>
                {p.href && (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-4 text-blue-700 font-medium hover:underline"
                  >
                    View on GitHub <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work at Anju */}
      <section className="py-12 bg-blue-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="text-3xl font-bold mb-2 text-center text-blue-700">
            Shipped at Anju Software
          </h2>
          <p className="text-center text-gray-600 mb-8 max-w-3xl mx-auto">
            Internal tools in clinical-trial software, built mostly solo with
            AI coding agents, Feb to Nov 2026. Figures come from each tool&apos;s
            own logs; estimates are marked as estimates.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {anjuCaseStudies.map((c) => (
              <div
                key={c.name}
                className="rounded-xl border-2 border-blue-200 bg-white p-5 shadow-md flex flex-col"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-xl font-bold text-blue-700">{c.name}</h3>
                  {c.note && (
                    <Badge className="bg-blue-700 text-white">{c.note}</Badge>
                  )}
                </div>
                <p className="text-sm font-medium text-blue-500 mb-3">
                  {c.team}
                </p>
                <p className="text-sm text-gray-600 mb-2">
                  <span className="font-semibold text-gray-700">Problem: </span>
                  {c.problem}
                </p>
                <p className="text-sm text-gray-600 mb-3">
                  <span className="font-semibold text-gray-700">Built: </span>
                  {c.built}
                </p>
                <ul className="space-y-1 text-sm text-gray-700 mb-4">
                  {c.results.map((r) => (
                    <li key={r} className="flex gap-2">
                      <span className="text-blue-600">✓</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {c.stack.map((t) => (
                    <Badge key={t} variant="outline" className="border-blue-200 text-blue-700">
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How I work */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold mb-8 text-center text-blue-700">
            How I Work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howIWork.map((h) => (
              <div key={h.title} className="rounded-xl bg-blue-50 p-5">
                <h3 className="font-semibold text-blue-700 mb-2">{h.title}</h3>
                <p className="text-sm text-gray-600">{h.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-12 bg-blue-50/40">
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="text-3xl font-bold mb-8 text-center text-blue-700">
            Earlier AI Experiments
          </h2>
          <Suspense fallback={<ProjectsSkeleton />}>
            <ProjectGrid posts={posts} />
          </Suspense>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 bg-blue-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 text-blue-700">
            Let&apos;s Talk
          </h2>
          <p className="mb-6 text-gray-600">
            Hiring for AI enablement, forward deployed or AI product roles, or want help getting a team to use AI? I&apos;d love to connect.
          </p>
          <div className="flex justify-center gap-4">
            <Button
              variant="outline"
              className="bg-white text-blue-700 border-blue-200 hover:bg-blue-700 hover:text-white transition-colors duration-300"
              asChild
            >
              <a href="mailto:joshuasingarayer@gmail.com" aria-label="Email me">
                <Mail className="mr-2 h-4 w-4" /> Email Me
              </a>
            </Button>
            <Button
              variant="outline"
              className="bg-white text-blue-700 border-blue-200 hover:bg-blue-700 hover:text-white transition-colors duration-300"
              asChild
            >
              <a
                href="https://github.com/raptors2019-ai"
                target="_blank"
                aria-label="My GitHub"
              >
                <Github className="mr-2 h-4 w-4" /> GitHub
              </a>
            </Button>
            <Button
              variant="outline"
              className="bg-white text-blue-700 border-blue-200 hover:bg-blue-700 hover:text-white transition-colors duration-300"
              asChild
            >
              <a
                href="https://www.linkedin.com/in/joshuasingarayer/"
                target="_blank"
                aria-label="My LinkedIn"
              >
                <Linkedin className="mr-2 h-4 w-4" /> LinkedIn
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function ProjectsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(3)].map((_, i) => (
        <Skeleton key={i} className="h-64 w-full rounded-xl" />
      ))}
    </div>
  );
}

export const revalidate = 300;
