'use client';

import Link from "next/link";
import { Sparkles, ArrowRight, Film } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden px-6 py-16 transition-colors duration-500">
      <div
        className="pointer-events-none absolute inset-0 text-neutral-900 opacity-5 dark:text-white"
        style={{
          backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-4 py-1.5 text-xs font-medium tracking-wide text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
            <Sparkles size={14} className="text-amber-500" />
            Full-Stack Developer &amp; 2D Digital Artist
          </span>

          <h1 className="font-display mt-6 text-5xl font-bold leading-tight tracking-tight text-neutral-900 dark:text-white md:text-6xl">
            I build systems.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 via-amber-500 to-cyan-500">I draw worlds.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg text-neutral-600 dark:text-neutral-400">
            Student developer building full-stack apps with NestJS,
            PostgreSQL and Next.js — and hand-drawn 2D animation with
            FlipaClip and MediBang Paint. This is where both live.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-neutral-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
            >
              View My Code
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/art"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-neutral-900 px-6 py-3 text-sm font-bold text-neutral-950 transition-colors hover:border-fuchsia-600 hover:text-fuchsia-600 dark:border-neutral-400 dark:text-neutral-100 dark:hover:border-fuchsia-400 dark:hover:text-fuchsia-400"
            >
              See My Art
              <Film size={16} />
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
            {["React", "Next.js", "NestJS", "PostgreSQL", "TypeScript", "Tailwind", "FlipaClip", "MediBang"].map((t) => (
              <span
                key={t}
                className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-600"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="animate-float relative w-full max-w-sm">
            <div className="relative aspect-square overflow-hidden rounded-3xl border-2 border-amber-500/30 bg-neutral-950 p-2 shadow-2xl shadow-amber-500/10">
              <video
                src="/animations/michaelpaul.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover rounded-2xl"
              />
              <div className="absolute top-4 left-4 rounded-full bg-neutral-950/80 px-3 py-1 text-xs font-semibold text-amber-400 backdrop-blur border border-amber-500/20 flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                Live FlipaClip Loop
              </div>
            </div>
            <div className="font-hand absolute -bottom-5 -left-5 -rotate-3 rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-neutral-900 shadow-lg">
              hand-drawn, frame by frame
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
