'use client';

import Link from "next/link";
import { ArrowRight, Film, Crosshair } from "lucide-react";
import HeroBackdrop from "./HeroBackdrop";
import styles from "./HeroBackdrop.module.css";

export default function Hero() {
  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden px-6 py-16 transition-colors duration-500">
      <HeroBackdrop />
      <div className="hero-enter relative z-10 mx-auto grid w-full max-w-6xl xl:max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            Developer &amp; 2D Animator
            <Crosshair size={14} className="text-amber-500" />
          </span>

          <h1 className="font-display mt-5 text-5xl font-bold leading-[1.08] tracking-tight text-neutral-900 dark:text-white md:text-6xl xl:text-7xl">
            I build systems.
            <br />
            <span className="bg-gradient-to-r from-fuchsia-600 via-amber-500 to-cyan-600 bg-clip-text text-transparent dark:from-fuchsia-400 dark:via-amber-400 dark:to-cyan-400">
              I draw worlds.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-neutral-600 dark:text-neutral-400 md:text-lg">
            Student developer building full-stack apps with NestJS,
            PostgreSQL and Next.js — and hand-drawn 2D animation with
            FlipaClip and MediBang Paint. This is where both live.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
            >
              View My Code
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/art"
              className="inline-flex items-center gap-2 rounded-lg border border-neutral-900/25 bg-white/80 px-5 py-2.5 text-sm font-medium text-neutral-900 transition-all duration-200 hover:border-orange-400 hover:bg-orange-400 hover:text-white dark:border-white/25 dark:bg-white/5 dark:text-white dark:hover:border-orange-400 dark:hover:bg-orange-400 dark:hover:text-white"
            >
              See My Art
              <Film size={15} />
            </Link>
          </div>

          <div className="mt-9 flex flex-wrap gap-2">
            {["React", "Next.js", "NestJS", "PostgreSQL", "TypeScript", "Tailwind", "FlipaClip", "MediBang"].map((t) => (
              <span
                key={t}
                className="rounded-md border border-neutral-200/90 bg-white/80 px-2.5 py-1 font-mono text-[11px] font-medium text-neutral-600 shadow-2xs dark:border-neutral-800 dark:bg-neutral-900/80 dark:text-neutral-300"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Animator's Lightbox Frame */}
        <div className="relative flex justify-center lg:justify-end">
          <div className={`relative w-full max-w-md xl:max-w-lg ${styles.tilt}`}>
            {/* Corner registration marks */}
            <span aria-hidden="true" className="pointer-events-none absolute -top-4 -left-4 font-mono text-xs text-neutral-400/70 dark:text-neutral-600">+</span>
            <span aria-hidden="true" className="pointer-events-none absolute -top-4 -right-4 font-mono text-xs text-neutral-400/70 dark:text-neutral-600">+</span>
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-4 -left-4 font-mono text-xs text-neutral-400/70 dark:text-neutral-600">+</span>
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-4 -right-4 font-mono text-xs text-neutral-400/70 dark:text-neutral-600">+</span>

            <div className="overflow-hidden rounded-2xl border border-neutral-200/90 bg-white/90 shadow-2xl shadow-neutral-900/10 backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-900/90 dark:shadow-black/40">
              {/* Lightbox top bar */}
              <div className="flex items-center justify-between border-b border-neutral-200/80 bg-neutral-50/90 px-4 py-2.5 font-mono text-[11px] text-neutral-500 dark:border-neutral-800 dark:bg-neutral-950/80 dark:text-neutral-400">
                <span className="flex items-center gap-2 font-medium">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  PREVIEW // ORIGINALCHARACTER.MP4
                </span>
                <span>50 FPS · LOOP</span>
              </div>

              {/* Animation canvas */}
              <div className="relative aspect-square bg-neutral-950 p-2">
                <video
                  src="/animations/originalcharacter.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full w-full rounded-xl object-cover"
                />
              </div>
            </div>

            {/* Handwritten sticky note */}
            <div className="font-hand absolute -right-3 -bottom-4 rotate-2 rounded-lg border border-amber-300/80 bg-amber-300 px-3.5 py-2 text-xs font-semibold text-neutral-900 shadow-lg">
              hand-drawn, frame by frame
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
