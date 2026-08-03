'use client';

import { useState } from "react";
import { Eye, EyeOff, Layers, Image as ImageIcon, Sparkles } from "lucide-react";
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

export default function LayerToggleViewer({
  layers: initialLayers = defaultDemoLayers,
  title = "Cyberpunk Metropolis",
  imageUrl = "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1200&q=80",
}: LayerToggleViewerProps) {
  const [layers, setLayers] = useState<LayerItem[]>(() =>
    initialLayers.map((l) => ({ ...l, visible: l.visible ?? true }))
  );
  const [activeLayerId, setActiveLayerId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setLayers((prev) =>
      prev.map((l) => (l.id === id ? { ...l, visible: !l.visible } : l))
    );
  };

  const activeLayer = layers.find((l) => l.id === activeLayerId);
  const visibleLayers = layers.filter((l) => l.visible ?? true);

  // Get current active image to display: if a specific layer is clicked, show that layer; otherwise show top visible layer or main artwork picture
  const currentDisplayImage =
    activeLayer?.imageUrl ||
    visibleLayers[0]?.imageUrl ||
    imageUrl;

  return (
    <div className="rounded-3xl border border-neutral-200/50 bg-white/70 backdrop-blur-md p-6 shadow-xl shadow-amber-500/5 dark:border-neutral-800/50 dark:bg-neutral-900/60 transition-all hover:shadow-2xl hover:shadow-fuchsia-500/10">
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

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        {/* Main Digital Artwork Picture Display */}
        <div className="relative aspect-video overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950 dark:border-neutral-800 flex items-center justify-center group shadow-inner">
          {visibleLayers.length > 0 ? (
            <img
              src={currentDisplayImage}
              alt={activeLayer?.name || title}
              className="h-full w-full object-cover transition-all duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="relative z-10 flex h-full flex-col items-center justify-center text-sm text-neutral-400">
              <EyeOff size={36} className="mb-2 opacity-50 text-amber-500" />
              <span>All MediBang art layers hidden</span>
            </div>
          )}

          <div className="absolute bottom-4 left-4 rounded-lg bg-neutral-950/80 px-3 py-1.5 text-xs font-medium text-amber-400 backdrop-blur border border-neutral-800 flex items-center gap-2">
            <ImageIcon size={14} />
            <span>{activeLayer ? `Layer View: ${activeLayer.name}` : `Full Digital Illustration`}</span>
          </div>
        </div>

        {/* Layer Stack Controls */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              MediBang Art Layers ({visibleLayers.length}/{layers.length})
            </h4>
            <button
              onClick={() => {
                setActiveLayerId(null);
                setLayers(layers.map((l) => ({ ...l, visible: true })));
              }}
              className="text-xs text-amber-500 font-medium hover:underline"
            >
              Reset View
            </button>
          </div>

          <div className="space-y-2">
            {layers.map((layer) => {
              const isSelected = activeLayerId === layer.id;
              const isVisible = layer.visible ?? true;

              return (
                <div
                  key={layer.id}
                  onClick={() => setActiveLayerId(isSelected ? null : layer.id)}
                  className={`cursor-pointer flex items-center justify-between rounded-xl border px-3 py-3 text-left text-sm transition-all ${
                    isSelected
                      ? "border-amber-500 bg-amber-500/10 dark:bg-amber-500/10"
                      : isVisible
                      ? "border-neutral-200 bg-neutral-50 hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700"
                      : "border-neutral-200 bg-white opacity-40 dark:border-neutral-850 dark:bg-neutral-950"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className={`h-3.5 w-3.5 rounded-md shrink-0 ${layer.color || 'bg-amber-400'}`} />
                    <span
                      className={
                        isVisible
                          ? "font-medium text-neutral-800 dark:text-neutral-200"
                          : "text-neutral-400 line-through dark:text-neutral-500"
                      }
                    >
                      {layer.name}
                    </span>
                  </span>


                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
