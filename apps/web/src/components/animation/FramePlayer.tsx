'use client';

import { useState, useRef, useEffect } from "react";
import { Film, Play, Pause, Zap, Maximize2, Volume2, VolumeX } from "lucide-react";
import { AnimationLoop } from "@digital-flipbook-frame/shared-types";

interface FramePlayerProps {
  animation?: Partial<AnimationLoop>;
}

export default function FramePlayer({
  animation = {
    title: "Mascot Idle & Eye Blink Loop",
    fps: 12,
    videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    tags: ["FlipaClip", "2D Animation", "Character Design"],
  },
}: FramePlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [speed, setSpeed] = useState<number>(1);

  const videoSrc = animation.videoUrl || "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  }, [speed]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  // Fullscreen lintas browser: standar, prefix WebKit (Safari/Chrome lama), dan iPhone Safari
  // yang hanya punya video.webkitEnterFullscreen().
  const handleFullscreen = async () => {
    const v = videoRef.current as
      | (HTMLVideoElement & {
          webkitRequestFullscreen?: () => void;
          webkitEnterFullscreen?: () => void;
        })
      | null;
    if (!v) return;
    const doc = document as Document & {
      webkitFullscreenElement?: Element | null;
      webkitExitFullscreen?: () => void;
    };
    try {
      if (document.fullscreenElement || doc.webkitFullscreenElement) {
        if (document.exitFullscreen) await document.exitFullscreen();
        else doc.webkitExitFullscreen?.();
        return;
      }
      if (v.requestFullscreen) await v.requestFullscreen();
      else if (v.webkitRequestFullscreen) v.webkitRequestFullscreen();
      else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
    } catch {
      // Beberapa browser mobile menolak requestFullscreen pada <video>; coba jalur iPhone.
      try {
        v.webkitEnterFullscreen?.();
      } catch {
        /* tidak didukung: kontrol bawaan video tetap punya tombol fullscreen */
      }
    }
  };

  // Cadangan kalau atribut loop gagal: mulai lagi dari awal
  const handleEnded = () => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {});
  };

  return (
    <div className="rounded-3xl border border-neutral-200/50 bg-white/70 backdrop-blur-md p-6 shadow-xl shadow-fuchsia-500/5 dark:border-neutral-800/50 dark:bg-neutral-900/60 transition-all motion-safe:hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-500/10">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Film className="text-amber-500" size={20} />
          <h3 className="font-display text-lg font-bold text-neutral-900 dark:text-white">
            {animation.title}
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {animation.tags?.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Live Video Player Display */}
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950 dark:border-neutral-800 flex items-center justify-center group">
        <video
          ref={videoRef}
          src={videoSrc}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          controls
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={handleEnded}
          className="h-full w-full object-cover [&:fullscreen]:object-contain"
        />

        <div className="absolute top-4 right-4 rounded-lg bg-neutral-950/80 px-3 py-1 text-xs font-mono text-amber-400 backdrop-blur border border-neutral-800 pointer-events-none">
          Live Loop • {speed}x
        </div>
      </div>

      {/* Live Video Quick Actions */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-100 pt-4 dark:border-neutral-800">
        <div className="flex items-center gap-3">
          <button
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause video" : "Play video"}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-neutral-950 transition-colors hover:bg-amber-400 font-semibold shadow-md"
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
          </button>

          <button
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-neutral-200 text-neutral-700 transition-colors hover:border-amber-400 dark:border-neutral-700 dark:text-neutral-200"
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>

          <button
            onClick={handleFullscreen}
            aria-label="Fullscreen"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-neutral-200 text-neutral-700 transition-colors hover:border-amber-400 dark:border-neutral-700 dark:text-neutral-200"
          >
            <Maximize2 size={16} />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-xs font-medium text-neutral-500 dark:text-neutral-400">
            <Zap size={14} className="text-amber-500" />
            <span>Speed:</span>
          </div>
          {[0.5, 1, 1.5, 2].map((s) => (
            <button
              key={s}
              onClick={() => setSpeed(s)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${speed === s
                ? "bg-neutral-900 text-white dark:bg-orange-400 dark:text-neutral-900"
                : "bg-neutral-100 text-neutral-600 hover:bg-orange-400 dark:bg-neutral-800 dark:text-neutral-300"
                }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
