import FilmStrip from "@/components/animation/FilmStrip";
import HorizontalGallery from "@/components/gallery/HorizontalGallery";
import { fetchArtworks, fetchAnimations } from "@/lib/api";
import { Palette, Film } from "lucide-react";

export const metadata = {
  title: "Art & Animation | The Digital Flipbook & Frame",
  description: "Hand-drawn 2D animation loops (FlipaClip) and multi-layered digital illustrations (MediBang Paint).",
};

export default async function ArtPage() {
  const artworks = await fetchArtworks();
  const animations = await fetchAnimations();

  return (
    <div>
      <div className="mx-auto max-w-6xl xl:max-w-7xl px-6 pt-16 pb-12">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-500">
          <Palette size={16} /> Digital Art &amp; Motion
        </span>
        <h1 className="font-display mt-2 text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl">
          The Gallery &amp; Flipbook
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">
          Explore illustrations and frame-by-frame 2D animation loops.
        </p>
      </div>

      {/* Animasi: film strip */}
      <section className="mx-auto max-w-6xl xl:max-w-7xl px-6 pb-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div className="flex items-center gap-2">
            <Film className="text-amber-500" size={24} />
            <h2 className="font-display text-2xl font-bold text-neutral-900 dark:text-white">
              Animation Reel
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            {String(animations.length).padStart(2, "0")} loops · hover untuk memutar · klik untuk membuka
          </p>
        </div>
        <FilmStrip animations={animations} />
      </section>

      {/* Drawings: galeri horizontal (full-bleed, di luar container) */}
      <HorizontalGallery artworks={artworks} />
    </div>
  );
}
