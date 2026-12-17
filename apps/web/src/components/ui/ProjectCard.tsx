import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@digital-flipbook-frame/shared-types";

const demoProject: Project = {
  id: "demo-1",
  title: "LayerVault CMS",
  slug: "layervault-cms",
  summary:
    "A CMS for multi-layered illustrations. NestJS + PostgreSQL model artwork, layers, tags and revisions; a Next.js viewer lets visitors toggle MediBang layers on and off.",
  imageUrl: "/projects/flipbook-engine.jpg",
  stack: ["NestJS", "PostgreSQL", "Next.js", "Prisma"],
  repoUrl: "https://github.com",
  liveUrl: "https://example.com",
  createdAt: new Date().toISOString(),
};

interface ProjectCardProps {
  project?: Project;
}

export default function ProjectCard({ project = demoProject }: ProjectCardProps) {
  return (
    <div className="group relative flex h-full flex-col justify-between rounded-2xl border border-neutral-200/80 bg-white/80 backdrop-blur-md p-6 shadow-xl shadow-amber-500/5 transition-all motion-safe:hover:-translate-y-1 hover:border-amber-400/50 hover:shadow-2xl hover:shadow-amber-500/10 dark:border-neutral-800/80 dark:bg-neutral-900/70 dark:hover:border-amber-500/40">
      <span aria-hidden="true" className="pointer-events-none absolute top-2.5 left-3 font-mono text-[10px] text-neutral-300 dark:text-neutral-700">+</span>
      <span aria-hidden="true" className="pointer-events-none absolute top-2.5 right-3 font-mono text-[10px] text-neutral-300 dark:text-neutral-700">+</span>
      <div>
        {project.imageUrl && (
          <Link
            href={`/projects/${project.slug}`}
            className="mb-5 block aspect-video overflow-hidden rounded-xl border border-neutral-200/70 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-800/50"
          >
            <img
              src={project.imageUrl}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </Link>
        )}

        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-neutral-900 dark:text-white">
            <Link href={`/projects/${project.slug}`} className="hover:text-amber-500 transition-colors">
              {project.title}
            </Link>
          </h3>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <span
              key={s}
              className="rounded-md border border-neutral-200/70 bg-neutral-50/90 px-2.5 py-1 font-mono text-[11px] font-medium text-neutral-600 dark:border-neutral-800 dark:bg-neutral-800/80 dark:text-neutral-300"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-neutral-100 pt-4 dark:border-neutral-800">
        <div className="flex items-center gap-4">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 transition-colors hover:text-amber-500 dark:text-neutral-300"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              Code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 transition-colors hover:text-amber-500 dark:text-neutral-300"
            >
              Live
              <ArrowUpRight size={15} />
            </a>
          )}
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="inline-block text-xs font-medium text-amber-500 transition-transform hover:translate-x-1 hover:underline"
        >
          Case Study &rarr;
        </Link>
      </div>
    </div>
  );
}
