import Hero from "@/components/sections/Hero";
import ProjectCard from "@/components/ui/ProjectCard";
import LayerToggleViewer from "@/components/gallery/LayerToggleViewer";
import FramePlayer from "@/components/animation/FramePlayer";
import Link from "next/link";
import { fetchProjects, fetchArtworks, fetchAnimations } from "@/lib/api";
import { Code2, Palette, Film, ArrowRight } from "lucide-react";

export default async function Home() {
  const projects = await fetchProjects();
  const artworks = await fetchArtworks();
  const animations = await fetchAnimations();

  return (
    <div className="home-enter">
      <Hero />

      {/* Featured Projects Section */}
      <section id="projects" className="mx-auto max-w-6xl xl:max-w-7xl px-6 py-20 border-t border-neutral-100 dark:border-neutral-900">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-500">
              <Code2 size={16} /> Full-Stack Engineering
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-neutral-900 dark:text-white md:text-4xl">
              Systems &amp; Architecture
            </h2>
            <p className="mt-2 text-neutral-600 dark:text-neutral-400">
              Backend RESTful microservices, database schemas, and responsive web clients.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-500 hover:underline"
          >
            All Projects ({projects.length}) <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* Interactive Frame Showcase */}
      <section id="art" className="bg-neutral-50 px-6 py-20 dark:bg-neutral-900/50 border-t border-b border-neutral-200/60 dark:border-neutral-800">
        <div className="mx-auto max-w-6xl xl:max-w-7xl">
          <div className="mb-10 text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-500">
              <Palette size={16} /> Digital Frame
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-neutral-900 dark:text-white md:text-4xl">
              Interactive Layer Anatomy
            </h2>
            <p className="mt-2 text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto">
              Every artwork starts with structured layers. Toggle visibility on and off to see how lineart, base colors, and FX combine.
            </p>
          </div>

          <LayerToggleViewer
            title={artworks[0]?.title || "Andra Laut & Kaniraras Valeska"}
            imageUrl={artworks[0]?.imageUrl}
            layers={artworks[0]?.layers}
          />
        </div>
      </section>

      {/* FlipaClip Flipbook Animation Section */}
      <section id="animation" className="mx-auto max-w-6xl xl:max-w-7xl px-6 py-20">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-500">
              <Film size={16} /> Digital Flipbook
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-neutral-900 dark:text-white md:text-4xl">
              Frame-by-Frame Motion
            </h2>
            <p className="mt-2 text-neutral-600 dark:text-neutral-400">
              Hand-drawn 2D animation loops exported from FlipaClip with scrub controls and FPS adjustment.
            </p>
          </div>
          <Link
            href="/art"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-500 hover:underline"
          >
            Explore Gallery &rarr;
          </Link>
        </div>

        <FramePlayer animation={animations[0]} />
      </section>
    </div>
  );
}