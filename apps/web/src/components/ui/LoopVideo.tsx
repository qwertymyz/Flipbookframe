'use client';

import { useEffect, useRef, type VideoHTMLAttributes } from 'react';

type Props = Omit<VideoHTMLAttributes<HTMLVideoElement>, 'autoPlay' | 'loop' | 'muted' | 'controls'>;

/**
 * Video dekoratif yang selalu berulang (tanpa kontrol).
 * Selain atribut `loop`, ada pengaman: kalau video berhenti sendiri (loop gagal di akhir,
 * mode hemat daya, tab sempat disembunyikan, atau lepas dari layar) ia dinyalakan lagi.
 */
export default function LoopVideo(props: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    let timer = 0;

    const resume = () => {
      if (document.hidden) return;
      if (v.ended) v.currentTime = 0;
      v.play().catch(() => {});
    };
    // Tanpa kontrol, pengguna tidak bisa menjeda: setiap jeda adalah jeda yang tidak diinginkan.
    const onPause = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(resume, 250);
    };
    const onVisibility = () => {
      if (!document.hidden) resume();
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && v.paused) resume();
    });

    v.addEventListener('pause', onPause);
    v.addEventListener('ended', resume);
    document.addEventListener('visibilitychange', onVisibility);
    io.observe(v);
    resume();

    return () => {
      window.clearTimeout(timer);
      v.removeEventListener('pause', onPause);
      v.removeEventListener('ended', resume);
      document.removeEventListener('visibilitychange', onVisibility);
      io.disconnect();
    };
  }, []);

  return <video ref={ref} autoPlay loop muted playsInline preload="auto" {...props} />;
}
