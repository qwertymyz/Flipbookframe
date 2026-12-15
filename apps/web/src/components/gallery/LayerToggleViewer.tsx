'use client';

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Layers, Image as ImageIcon, Sparkles, Maximize2, Minimize2 } from "lucide-react";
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
  title = "Andra Laut & Kaniraras Valeska",
  imageUrl = "/drawings/fullrender.png",
}: LayerToggleViewerProps) {
  const currentDisplayImage = imageUrl || initialLayers[0]?.imageUrl;

  // --- Fullscreen -----------------------------------------------------------
  // Uses the browser Fullscreen API. Where it isn't available (e.g. iPhone
  // Safari only allows it for <video>), falls back to a fixed full-viewport
  // overlay so the button still works.
  const frameRef = useRef<HTMLDivElement>(null);
  const [nativeFull, setNativeFull] = useState(false);
  const [fallbackFull, setFallbackFull] = useState(false);
  const isFull = nativeFull || fallbackFull;

  useEffect(() => {
    const onChange = () =>
      setNativeFull(document.fullscreenElement === frameRef.current);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFallbackFull(false);
    };
    document.addEventListener("fullscreenchange", onChange);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  // Lock page scroll while the fallback overlay is open.
  useEffect(() => {
    if (!fallbackFull) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [fallbackFull]);

  const toggleFullscreen = async () => {
    const el = frameRef.current;
    if (!el) return;

    if (isFull) {
      if (document.fullscreenElement) await document.exitFullscreen();
      setFallbackFull(false);
      return;
    }

    if (el.requestFullscreen) {
      try {
        await el.requestFullscreen();
        return;
      } catch {
        // fall through to the overlay fallback
      }
    }
    setFallbackFull(true);
  };

  // Image + fullscreen button. This is the part that goes fullscreen.
  const frame = (
    <div
      ref={frameRef}
      className={
        isFull
          ? `flex h-full w-full flex-col gap-4 bg-neutral-950 p-4 ${fallbackFull ? "fixed inset-0 z-[100]" : ""
          }`
          : ""
      }
    >
      {/* Main Digital Artwork Picture Display */}
      <div
        className={`relative overflow-hidden border border-neutral-200 bg-neutral-950 dark:border-neutral-800 flex items-center justify-center group shadow-inner ${isFull ? "min-h-0 flex-1 rounded-xl" : "aspect-video rounded-2xl"
          }`}
      >
        <img
          src={currentDisplayImage}
          alt={title}
          className={`h-full w-full transition-all duration-300 ${isFull ? "object-contain" : "object-cover group-hover:scale-105"
            }`}
        />

        <div className="absolute bottom-4 left-4 rounded-lg bg-neutral-950/80 px-3 py-1.5 text-xs font-medium text-amber-400 backdrop-blur border border-neutral-800 flex items-center gap-2">
          <ImageIcon size={14} />
          <span>Full Digital Illustration</span>
        </div>
      </div>

      <div className={`flex justify-end ${isFull ? "" : "mt-4"}`}>
        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label={isFull ? "Exit fullscreen" : "Fullscreen"}
          className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors hover:border-amber-400 hover:scale-105 ${isFull
            ? "border-neutral-700 text-neutral-200"
            : "border-neutral-200 text-neutral-700 dark:border-neutral-700 dark:text-neutral-200"
            }`}
        >
          {isFull ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
        </button>
      </div>
    </div>
  );

  return (
    <>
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

        {/* In the fallback mode the frame is portaled to <body>: the card's backdrop-blur
            would otherwise make `fixed` position relative to the card, not the viewport. */}
        {fallbackFull ? <div className="aspect-video rounded-2xl bg-neutral-950/5" /> : frame}
      </div>
      {fallbackFull && createPortal(frame, document.body)}
    </>
  );
}
