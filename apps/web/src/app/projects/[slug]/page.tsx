import { fetchProjectBySlug } from "@/lib/api";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await fetchProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Case Study | Digital Flipbook & Frame`,
    description: project.summary,
  };
}

export default async function SingleProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await fetchProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-amber-500 transition-colors mb-8"
      >
        <ArrowLeft size={16} /> Back to Projects
      </Link>

      <div className="rounded-3xl border border-neutral-200 bg-white p-8 transition-colors hover:border-amber-400/50 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-amber-500/40">
        {project.imageUrl && (
          <div className="mb-8 aspect-video overflow-hidden rounded-2xl border border-neutral-200/70 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-800/50">
            <img
              src={project.imageUrl}
              alt={project.title}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <h1 className="font-display text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl">
          {project.title}
        </h1>

        <p className="mt-4 text-xl text-neutral-600 dark:text-neutral-400">
          {project.summary}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.stack.map((tech: string) => (
            <span
              key={tech}
              className="rounded-full bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-500"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-neutral-100 pt-6 dark:border-neutral-800">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              View Source Code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-neutral-800 transition-colors hover:border-amber-400 hover:text-amber-500 dark:border-neutral-700 dark:text-neutral-200"
            >
              Live Demo <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>

      <div className="mt-10 space-y-8 rounded-3xl border border-neutral-200 bg-white p-8 transition-colors hover:border-amber-400/50 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-amber-500/40">
        <h2 className="font-display text-2xl font-bold text-neutral-900 dark:text-white">
          System Overview &amp; Architecture
        </h2>

        <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
          {project.description || project.summary}
        </p>

        <div className="space-y-4">
          <h3 className="font-display text-lg font-bold text-neutral-900 dark:text-white">
            Key Features &amp; Implementation
          </h3>

          <ul className="space-y-3">
            {[
              "Restful API built with NestJS modular architecture and dependency injection",
              "Database schema designed with PostgreSQL & Prisma ORM",
              "Next.js App Router front-end with server side rendering",
              "Type safety across backend and client using shared interfaces",
            ].map((feat) => (
              <li key={feat} className="flex items-start gap-3 text-sm text-neutral-600 dark:text-neutral-300">
                <CheckCircle2 size={18} className="text-amber-500 shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
