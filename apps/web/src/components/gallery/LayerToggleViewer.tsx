'use client';

import { useRef, useSyncExternalStore } from "react";
import { Layers, Image as ImageIcon, Sparkles, Maximize2 } from "lucide-react";
import { Layer } from "@digital-flipbook-frame/shared-types";

export interface LayerItem extends Partial<Layer> {
  id: string;
  name: string;
  color?: string;
  imageUrl?: string;
  visible?: boolean;
  opacity?: number;
}

const defaultDemoLayers: LayerItem[] = [
  { id: "full", name: "Full Artwork Rendering", color: "bg-amber-500", imageUrl: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1200&q=80", visible: true },
  { id: "lineart", name: "MediBang Ink Lineart", color: "bg-neutral-900", imageUrl: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=1200&q=80", visible: true },
  { id: "colors", name: "Base Color Palette", color: "bg-amber-400", imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&q=80", visible: true },
  { id: "bg", name: "Background & Atmosphere", color: "bg-neutral-800", imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&q=80", visible: true },
];

interface LayerToggleViewerProps {
  layers?: Layer[] | LayerItem[];
  title?: string;
  imageUrl?: string;
}

// Whether this browser can fullscreen an element (iPhone Safari can't).
// `true` on the server so the first render matches.
const subscribeNothing = () => () => {};
const getCanFullscreen = () => !!document.documentElement.requestFullscreen;

export default function LayerToggleViewer({
  layers: initialLayers = defaultDemoLayers,
  title = "Andra Laut & Kaniraras Valeska",
  imageUrl = "/drawings/fullrender.png",
}: LayerToggleViewerProps) {
  const currentDisplayImage = imageUrl || initialLayers[0]?.imageUrl;

  const imgRef = useRef<HTMLImageElement>(null);
  const canFullscreen = useSyncExternalStore(subscribeNothing, getCanFullscreen, () => true);

  // Same as the animation player: fullscreen the media element itself.
  const handleFullscreen = () => {
    if (imgRef.current?.requestFullscreen) {
      Promise.resolve(imgRef.current.requestFullscreen()).catch(() => {});
    }
  };

  return (
    <div className="rounded-3xl border border-neutral-200/50 bg-white/70 backdrop-blur-md p-6 shadow-xl shadow-amber-500/5 dark:border-neutral-800/50 dark:bg-neutral-900/60 transition-all motion-safe:hover:-translate-y-1 hover:shadow-2xl hover:shadow-fuchsia-500/10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Layers className="text-amber-500" size={20} />
          <h3 className="font-display text-lg font-bold text-neutral-900 dark:text-white">
            {title}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-500 flex items-center gap-1.5">
            <Sparkles size={13} />
            MediBang Paint Art
          </span>
        </div>
      </div>

      {/* Main Digital Artwork Picture Display */}
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950 dark:border-neutral-800 flex items-center justify-center group shadow-inner">
        <img
          ref={imgRef}
          src={currentDisplayImage}
          alt={title}
          className="h-full w-full object-cover transition-all duration-300 group-hover:scale-105 [&:fullscreen]:object-contain [&:-webkit-full-screen]:object-contain"
        />

        <div className="absolute bottom-4 left-4 rounded-lg bg-neutral-950/80 px-3 py-1.5 text-xs font-medium text-amber-400 backdrop-blur border border-neutral-800 flex items-center gap-2">
          <ImageIcon size={14} />
          <span>Full Digital Illustration</span>
        </div>
      </div>

      {canFullscreen && (
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={handleFullscreen}
            aria-label="Fullscreen"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-neutral-200 text-neutral-700 transition-colors hover:border-amber-400 hover:scale-105 dark:border-neutral-700 dark:text-neutral-200"
          >
            <Maximize2 size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
