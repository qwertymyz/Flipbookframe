'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, Maximize2, Palette } from 'lucide-react';
import type { Artwork } from '@digital-flipbook-frame/shared-types';
import Modal from '@/components/ui/Modal';
import styles from './HorizontalGallery.module.css';

const pad = (n: number) => String(n).padStart(2, '0');
const HEIGHTS = [styles.h0, styles.h1, styles.h2];
const OFFSETS = [styles.up, styles.down, ''];

/**
 * Galeri drawings:
 * - layar >=1024px: stage menempel di layar, scroll ke bawah menggeser galeri ke samping;
 * - HP / tablet / reduced-motion: galeri biasa yang digeser dengan jari (snap).
 * Klik gambar untuk lightbox (panah kiri/kanan, Esc, fullscreen).
 */
export default function HorizontalGallery({ artworks }: { artworks: Artwork[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    const fill = fillRef.current;
    if (!section || !stage || !track || !fill) return;

    const mq = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
    let maxX = 0;
    let raf = 0;
    let last = -1;

    const update = () => {
      raf = 0;
      if (!mq.matches) return;
      const rect = section.getBoundingClientRect();
      const range = rect.height - stage.clientHeight;
      const p = range > 0 ? Math.min(1, Math.max(0, -rect.top / range)) : 0;
      track.style.transform = `translate3d(${(-p * maxX).toFixed(1)}px, 0, 0)`;
      fill.style.transform = `scaleX(${p.toFixed(4)})`;
      const i = Math.round(p * Math.max(artworks.length - 1, 0));
      if (i !== last) {
        last = i;
        setIndex(i);
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const measure = () => {
      if (!mq.matches) {
        section.style.height = '';
        track.style.transform = '';
        return;
      }
      maxX = Math.max(track.scrollWidth - stage.clientWidth, 0);
      section.style.height = `${maxX + stage.clientHeight}px`;
      schedule();
    };

    measure();
    const ro = new ResizeObserver(measure); // gambar yang selesai dimuat mengubah lebar track
    ro.observe(track);
    ro.observe(stage);
    window.addEventListener('scroll', schedule, { passive: true });
    mq.addEventListener('change', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', schedule);
      mq.removeEventListener('change', measure);
      if (raf) cancelAnimationFrame(raf);
      section.style.height = '';
      track.style.transform = '';
    };
  }, [artworks.length]);

  const go = (d: number) =>
    setOpen((o) => (o === null ? o : (o + d + artworks.length) % artworks.length));
  const current = open !== null ? artworks[open] : null;

  return (
    <section ref={sectionRef} aria-label="Drawings gallery" className="relative">
      <div ref={stageRef} className={styles.stage}>
        <div ref={trackRef} className={styles.track}>
          {/* Panel pembuka */}
          <div className={`${styles.panel} ${styles.intro}`}>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-500">
              <Palette size={16} /> Digital Art
            </span>
            <h2 className="font-display mt-3 text-5xl font-bold leading-[1.05] tracking-tight text-neutral-900 sm:text-6xl dark:text-white">
              Drawings
            </h2>
            <p className="mt-4 max-w-sm text-neutral-600 dark:text-neutral-400">
              {pad(artworks.length)} karakter dan ilustrasi digital dari MediBang Paint.
              Klik gambar untuk melihatnya penuh.
            </p>
            <p className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
              <span className="hidden lg:inline">Scroll</span>
              <span className="lg:hidden">Geser</span>
              <ArrowRight size={14} className="text-amber-500" />
            </p>
          </div>

          {artworks.map((art, i) => (
            <figure key={art.id} className={`${styles.panel} ${OFFSETS[i % 3]}`}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Buka ${art.title}`}
                className={styles.btn}
              >
                <img
                  src={art.imageUrl}
                  alt={art.title}
                  draggable={false}
                  className={`${styles.img} ${HEIGHTS[i % 3]}`}
                />
              </button>
              <figcaption className="mt-4 flex items-baseline gap-3">
                <span className="font-mono text-xs font-semibold text-amber-500">{pad(i + 1)}</span>
                <span className="font-display text-base font-semibold text-neutral-900 dark:text-white">
                  {art.title}
                </span>
              </figcaption>
            </figure>
          ))}

          {/* Panel penutup */}
          <div className={`${styles.panel} ${styles.outro}`}>
            <p className="font-display text-3xl font-bold leading-tight text-neutral-900 dark:text-white">
              Setiap gambar punya halaman sendiri.
            </p>
            <p className="mt-3 text-neutral-600 dark:text-neutral-400">
              Lihat versi penuh, buka layar penuh, dan baca ceritanya.
            </p>
            {artworks[0] && (
              <Link
                href={`/art/${artworks[0].slug}`}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-amber-500 px-5 py-2.5 text-sm font-bold text-neutral-950 transition-colors hover:bg-amber-400"
              >
                Mulai dari yang pertama <ArrowRight size={16} />
              </Link>
            )}
          </div>
        </div>

        {/* Penunjuk progres (hanya saat galeri menempel di layar) */}
        <div className={styles.hud} aria-hidden="true">
          <span className="font-mono text-xs font-semibold tabular-nums text-neutral-700 dark:text-neutral-200">
            {pad(Math.min(index + 1, artworks.length))} / {pad(artworks.length)}
          </span>
          <div className={styles.bar}>
            <div ref={fillRef} className={styles.fill} />
          </div>
        </div>
      </div>

      <Modal
        open={open !== null}
        onClose={() => setOpen(null)}
        label={current ? current.title : 'Artwork'}
        widthClass="max-w-6xl"
        onKey={(e) => {
          if (e.key === 'ArrowRight') go(1);
          if (e.key === 'ArrowLeft') go(-1);
        }}
      >
        {current && <Lightbox art={current} index={open!} total={artworks.length} onPrev={() => go(-1)} onNext={() => go(1)} />}
      </Modal>
    </section>
  );
}

function Lightbox({
  art,
  index,
  total,
  onPrev,
  onNext,
}: {
  art: Artwork;
  index: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [canFullscreen, setCanFullscreen] = useState(false);
  useEffect(() => setCanFullscreen(!!document.documentElement.requestFullscreen), []);

  return (
    <div>
      <div className="relative flex items-center justify-center">
        <img
          ref={imgRef}
          src={art.imageUrl}
          alt={art.title}
          className="max-h-[72vh] w-auto max-w-full rounded-2xl border border-white/10 bg-neutral-900 object-contain shadow-2xl [&:fullscreen]:max-h-none [&:fullscreen]:rounded-none [&:fullscreen]:border-0 [&:fullscreen]:bg-black [&:fullscreen]:object-contain"
        />
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={onPrev}
              aria-label="Sebelumnya"
              className="absolute left-2 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-neutral-900/80 text-white backdrop-blur transition-colors hover:border-amber-400 hover:text-amber-400 sm:-left-5"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Berikutnya"
              className="absolute right-2 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-neutral-900/80 text-white backdrop-blur transition-colors hover:border-amber-400 hover:text-amber-400 sm:-right-5"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-white">
        <div>
          <p className="font-display text-xl font-bold">
            <span className="mr-3 font-mono text-sm text-amber-400">{pad(index + 1)}/{pad(total)}</span>
            {art.title}
          </p>
          {art.description && <p className="mt-1 max-w-xl text-sm text-neutral-300">{art.description}</p>}
        </div>
        <div className="flex items-center gap-3">
          {canFullscreen && (
            <button
              type="button"
              onClick={() => imgRef.current?.requestFullscreen?.()}
              aria-label="Fullscreen"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 transition-colors hover:border-amber-400 hover:text-amber-400"
            >
              <Maximize2 size={16} />
            </button>
          )}
          <Link
            href={`/art/${art.slug}`}
            className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-neutral-950 transition-colors hover:bg-amber-400"
          >
            Halaman detail <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
