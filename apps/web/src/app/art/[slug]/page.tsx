import { fetchArtworkBySlug } from "@/lib/api";
import LayerToggleViewer from "@/components/gallery/LayerToggleViewer";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

interface ArtworkPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ArtworkPageProps) {
  const { slug } = await params;
  const artwork = await fetchArtworkBySlug(slug);
  if (!artwork) return { title: "Artwork Not Found" };
  return {
    title: `${artwork.title} — MediBang Artwork | Digital Flipbook & Frame`,
    description: artwork.description,
  };
}

export default async function SingleArtworkPage({ params }: ArtworkPageProps) {
  const { slug } = await params;
  const artwork = await fetchArtworkBySlug(slug);

  if (!artwork) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <Link
        href="/art"
        className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-amber-500 transition-colors mb-8"
      >
        <ArrowLeft size={16} /> Back to Gallery
      </Link>

      <div className="mb-8">
        <h1 className="font-display text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl">
          {artwork.title}
        </h1>
        <p className="mt-3 text-lg text-neutral-600 dark:text-neutral-400">
          {artwork.description}
        </p>
      </div>

      <LayerToggleViewer title={artwork.title} imageUrl={artwork.imageUrl} layers={artwork.layers} />
    </div>
  );
}
