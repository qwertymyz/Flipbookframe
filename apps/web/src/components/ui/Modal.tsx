'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  label: string;
  /** Tombol keyboard tambahan (mis. panah kiri/kanan untuk lightbox). */
  onKey?: (e: KeyboardEvent) => void;
  children: ReactNode;
  /** Lebar maksimum panel, default max-w-5xl */
  widthClass?: string;
}

/**
 * Dialog sederhana: portal ke <body>, Esc / klik latar untuk menutup,
 * scroll halaman dikunci, fokus dikembalikan ke tombol pemicu saat ditutup.
 */
export default function Modal({ open, onClose, label, onKey, children, widthClass = 'max-w-5xl' }: ModalProps) {
  const [mounted, setMounted] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const onKeyRef = useRef(onKey);
  onCloseRef.current = onClose;
  onKeyRef.current = onKey;

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
      else onKeyRef.current?.(e);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open]);

  if (!mounted || !open) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-neutral-950/90 p-4 backdrop-blur-sm sm:p-8"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div ref={panelRef} tabIndex={-1} className={`relative w-full ${widthClass} outline-none`}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute -top-3 -right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-neutral-900 text-white shadow-lg transition-colors hover:border-amber-400 hover:text-amber-400 sm:-top-4 sm:-right-4"
        >
          <X size={18} />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  );
}
