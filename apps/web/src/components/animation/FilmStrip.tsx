'use client';

import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import type { AnimationLoop } from '@digital-flipbook-frame/shared-types';
import Modal from '@/components/ui/Modal';
import FramePlayer from '@/components/animation/FramePlayer';

const pad = (n: number) => String(n).padStart(2, '0');

// Lubang perforasi film (SVG kecil yang diulang)
const HOLES = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='30' height='22'><rect x='7' y='6' width='16' height='10' rx='3' fill='#f5edf4' fill-opacity='0.8'/></svg>",
)}")`;

const formatDuration = (ms?: number) => (ms ? `${Math.round(ms / 1000)}s` : '');

/**
 * "Film strip": animasi ditampilkan sebagai frame film berlubang.
 * Desktop: video diputar saat di-hover. Layar sentuh: diputar saat terlihat di layar.
 * Klik frame untuk membuka player lengkap (kecepatan, mute, fullscreen).
 */
export default function FilmStrip({ animations }: { animations: AnimationLoop[] }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <div className="overflow-x-auto rounded-2xl border border-neutral-800 bg-neutral-950 shadow-xl shadow-fuchsia-500/10 [scrollbar-color:#8a4884_transparent] [scrollbar-width:thin]">
        <div className="w-max min-w-full">
          <div className="h-[22px]" style={{ backgroundImage: HOLES, backgroundRepeat: 'repeat-x' }} aria-hidden="true" />
          <ul className="flex gap-3 px-4 py-1" onMouseLeave={() => setHovered(null)}>
            {animations.map((anim, i) => (
              <Frame
                key={anim.id}
                anim={anim}
                index={i}
                dimmed={hovered !== null && hovered !== i}
                active={hovered === i}
                onHover={() => setHovered(i)}
                onOpen={() => setOpen(i)}
              />
            ))}
          </ul>
          <div className="h-[22px]" style={{ backgroundImage: HOLES, backgroundRepeat: 'repeat-x' }} aria-hidden="true" />
        </div>
      </div>

      <Modal
        open={open !== null}
        onClose={() => setOpen(null)}
        label={open !== null ? animations[open].title : 'Animation'}
        widthClass="max-w-4xl"
      >
        {open !== null && <FramePlayer animation={animations[open]} />}
      </Modal>
    </>
  );
}

function Frame({
  anim,
  index,
  dimmed,
  active,
  onHover,
  onOpen,
}: {
  anim: AnimationLoop;
  index: number;
  dimmed: boolean;
  active: boolean;
  onHover: () => void;
  onOpen: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const cellRef = useRef<HTMLLIElement>(null);
  const [playing, setPlaying] = useState(false);
  const touch = useRef(false);

  useEffect(() => {
    touch.current = !window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const v = videoRef.current;
    const cell = cellRef.current;
    if (!v || !cell || !touch.current) return;
    // Layar sentuh tidak punya hover: putar saat frame terlihat jelas
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio > 0.6) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: [0, 0.6, 1] },
    );
    io.observe(cell);
    return () => io.disconnect();
  }, []);

  const play = () => {
    if (touch.current) return;
    videoRef.current?.play().catch(() => {});
  };
  const stop = () => {
    const v = videoRef.current;
    if (!v || touch.current) return;
    v.pause();
    v.currentTime = 0.1;
  };

  return (
    <li
      ref={cellRef}
      className="shrink-0 transition-opacity duration-300"
      style={{ opacity: dimmed ? 0.45 : 1 }}
    >
      <button
        type="button"
        onClick={onOpen}
        onMouseEnter={() => {
          onHover();
          play();
        }}
        onMouseLeave={stop}
        onFocus={play}
        onBlur={stop}
        aria-label={`Buka ${anim.title}`}
        className={`group relative block aspect-[4/3] w-[280px] overflow-hidden rounded-md border bg-neutral-900 text-left outline-none transition-all duration-300 sm:w-[340px] xl:w-[380px] ${
          active ? 'border-amber-400' : 'border-neutral-700 focus-visible:border-amber-400'
        }`}
      >
        <video
          ref={videoRef}
          src={`${anim.videoUrl}#t=0.1`}
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <span className="absolute top-2 left-2 rounded bg-neutral-950/80 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-amber-400 backdrop-blur">
          FR.{pad(index + 1)}
        </span>

        <span
          className={`absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-amber-500 text-neutral-950 shadow-lg transition-all duration-300 ${
            playing ? 'scale-50 opacity-0' : 'scale-100 opacity-90'
          }`}
        >
          <Play size={20} className="ml-0.5" />
        </span>

        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/50 to-transparent px-3 pt-8 pb-2.5">
          <span className="block font-display text-sm font-bold text-white">{anim.title}</span>
          <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-wider text-neutral-300">
            {anim.fps} fps{anim.durationMs ? ` · ${formatDuration(anim.durationMs)}` : ''}
          </span>
        </span>
      </button>
    </li>
  );
}
