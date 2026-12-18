import ProjectCard from "@/components/ui/ProjectCard";
import { fetchProjects } from "@/lib/api";
import { Code2 } from "lucide-react";

export const metadata = {
  title: "Projects | The Digital Flipbook & Frame",
  description: "Full-stack software development projects built with NestJS, Next.js, PostgreSQL, and Prisma.",
};

export default async function ProjectsPage() {
  const projects = await fetchProjects();

  return (
    <div className="mx-auto max-w-6xl xl:max-w-7xl px-6 py-16">
      <div className="mb-12">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-500">
          <Code2 size={16} /> Portfolio
        </span>
        <h1 className="font-display mt-2 text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl">
          Engineering Projects
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">
          A showcase of full-stack web applications, microservices, and interactive animation engines.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
