'use client';

import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@digital-flipbook-frame/shared-types';

const PREVIEW_W = 380;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Daftar project gaya editorial.
 * Desktop (kursor): saat satu baris di-hover, gambar project muncul dan mengikuti kursor
 * (sedikit miring mengikuti kecepatan gerak), baris lain meredup.
 * Layar sentuh / kecil: gambar tampil langsung di dalam baris.
 */
export default function ProjectList({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const cur = useRef({ x: 0, y: 0 });
  const raf = useRef(0);
  const canFollow = useRef(false);
  const reduced = useRef(false);

  useEffect(() => {
    canFollow.current = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return () => cancelAnimationFrame(raf.current);
  }, []);

  const tick = useCallback(() => {
    const el = previewRef.current;
    if (!el) {
      raf.current = 0;
      return;
    }
    const t = target.current;
    const c = cur.current;
    const dx = t.x - c.x;
    const dy = t.y - c.y;
    c.x += dx * 0.16;
    c.y += dy * 0.16;
    const rot = reduced.current ? 0 : clamp(dx * 0.05, -9, 9);
    el.style.transform = `translate3d(${c.x}px, ${c.y}px, 0) rotate(${rot}deg)`;
    raf.current = Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2 ? requestAnimationFrame(tick) : 0;
  }, []);

  const move = (e: ReactPointerEvent) => {
    if (!canFollow.current || e.pointerType !== 'mouse') return;
    target.current = { x: e.clientX + 36, y: e.clientY - (PREVIEW_W * 9) / 16 / 2 };
    if (!raf.current) raf.current = requestAnimationFrame(tick);
  };

  const enter = (i: number, e: ReactPointerEvent) => {
    if (!canFollow.current || e.pointerType !== 'mouse') return;
    target.current = { x: e.clientX + 36, y: e.clientY - (PREVIEW_W * 9) / 16 / 2 };
    // Pertama kali muncul: langsung di posisi kursor, jangan "terbang" dari pojok.
    if (active === null) cur.current = { ...target.current };
    setActive(i);
    if (!raf.current) raf.current = requestAnimationFrame(tick);
  };

  return (
    <>
      <ul
        className="border-t border-neutral-200 dark:border-neutral-800"
        onPointerMove={move}
        onPointerLeave={() => setActive(null)}
      >
        {projects.map((p, i) => {
          const isActive = active === i;
          const dimmed = active !== null && !isActive;
          return (
            <li
              key={p.id}
              className="border-b border-neutral-200 transition-opacity duration-300 motion-safe:animate-[page-enter_0.6s_cubic-bezier(0.22,1,0.36,1)_backwards] dark:border-neutral-800"
              style={{ opacity: dimmed ? 0.3 : 1, animationDelay: `${0.15 + i * 0.08}s` }}
            >
              <Link
                href={`/projects/${p.slug}`}
                onPointerEnter={(e) => enter(i, e)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className="group grid grid-cols-[auto_1fr_auto] items-start gap-x-4 gap-y-4 py-7 outline-none sm:gap-x-8 sm:py-9"
              >
                <span className="pt-2 font-mono text-xs font-semibold text-neutral-400 sm:pt-3 sm:text-sm dark:text-neutral-500">
                  {pad(i + 1)}
                </span>

                <div className="min-w-0">
                  <h2
                    className={`font-display text-3xl font-bold leading-tight tracking-tight transition-all duration-300 sm:text-5xl xl:text-6xl ${
                      isActive
                        ? 'translate-x-3 text-amber-500'
                        : 'text-neutral-900 dark:text-white'
                    } group-focus-visible:translate-x-3 group-focus-visible:text-amber-500`}
                  >
                    {p.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 max-w-2xl text-sm text-neutral-500 sm:text-base dark:text-neutral-400">
                    {p.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    {p.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>

                  {/* Layar sentuh / kecil: gambar langsung di baris */}
                  <div className="mt-5 aspect-video overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 lg:hidden dark:border-neutral-800 dark:bg-neutral-800/50">
                    {p.imageUrl && (
                      <img src={p.imageUrl} alt={p.title} className="h-full w-full object-cover" />
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-2 sm:pt-3">
                  <span className="hidden font-mono text-sm text-neutral-400 sm:inline dark:text-neutral-500">
                    {new Date(p.createdAt).getFullYear()}
                  </span>
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 sm:h-12 sm:w-12 ${
                      isActive
                        ? 'rotate-45 border-amber-500 bg-amber-500 text-neutral-950'
                        : 'border-neutral-300 text-neutral-700 dark:border-neutral-700 dark:text-neutral-200'
                    }`}
                  >
                    <ArrowUpRight size={20} />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      <p className="mt-6 font-mono text-xs uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
        {pad(projects.length)} projects · hover untuk preview
      </p>

      {/* Preview yang mengikuti kursor (hanya desktop) */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-40 hidden will-change-transform lg:block"
        style={{ width: PREVIEW_W }}
      >
        <div
          className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 shadow-2xl shadow-black/40 transition-[opacity,scale] duration-300 ease-out"
          style={{ opacity: active === null ? 0 : 1, scale: active === null ? 0.85 : 1 }}
        >
          {projects.map((p, i) => (
            <div
              key={p.id}
              className="absolute inset-0 transition-opacity duration-300"
              style={{ opacity: active === i ? 1 : 0 }}
            >
              {p.imageUrl ? (
                <img src={p.imageUrl} alt="" className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-amber-500/30 via-fuchsia-500/20 to-cyan-500/30 font-display text-6xl font-bold text-white/80">
                  {p.title.charAt(0)}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
