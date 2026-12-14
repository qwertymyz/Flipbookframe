import LayerToggleViewer from "@/components/gallery/LayerToggleViewer";
import FramePlayer from "@/components/animation/FramePlayer";
import { fetchArtworks, fetchAnimations } from "@/lib/api";
import { Palette, Film } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Art & Animation | The Digital Flipbook & Frame",
  description: "Hand-drawn 2D animation loops (FlipaClip) and multi-layered digital illustrations (MediBang Paint).",
};

export default async function ArtPage() {
  const artworks = await fetchArtworks();
  const animations = await fetchAnimations();

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-12">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-500">
          <Palette size={16} /> Digital Art &amp; Motion
        </span>
        <h1 className="font-display mt-2 text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl">
          The Gallery &amp; Flipbook
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">
          Explore multi-layered illustrations drawn in MediBang Paint and frame-by-frame 2D animation loops crafted in FlipaClip.
        </p>
      </div>

      {/* FlipaClip Animations Section */}
      <section className="mb-20">
        <div className="mb-6 flex items-center gap-2">
          <Film className="text-amber-500" size={24} />
          <h2 className="font-display text-2xl font-bold text-neutral-900 dark:text-white">
            FlipaClip 2D Animation Loops
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {animations.map((anim) => (
            <FramePlayer key={anim.id} animation={anim} />
          ))}
        </div>
      </section>

      {/* MediBang Artworks Section */}
      <section>
        <div className="mb-6 flex items-center gap-2">
          <Palette className="text-amber-500" size={24} />
          <h2 className="font-display text-2xl font-bold text-neutral-900 dark:text-white">
            MediBang Layer Anatomy Viewers
          </h2>
        </div>

        <div className="space-y-12">
          {artworks.map((art) => (
            <div key={art.id} className="space-y-4">
              <div className="flex items-center justify-between">
                <Link
                  href={`/art/${art.slug}`}
                  className="font-display text-xl font-bold text-neutral-900 dark:text-white hover:text-amber-500 transition-colors"
                >
                  {art.title} &rarr;
                </Link>
              </div>
              <LayerToggleViewer title={art.title} imageUrl={art.imageUrl} layers={art.layers} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
