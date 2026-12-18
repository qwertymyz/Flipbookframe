import Link from "next/link";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200/20 bg-white/50 backdrop-blur transition-colors dark:border-neutral-800/30 dark:bg-neutral-950/50">
      <div className="mx-auto max-w-6xl xl:max-w-7xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div>
            <Link
              href="/"
              className="font-display text-lg font-bold tracking-tight text-neutral-900 dark:text-white"
            >
              Flipbook<span className="text-amber-500">&amp;</span>Frame
            </Link>
            <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
              Full-Stack Developer &amp; 2D Digital Artist Portfolio
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm font-medium">
            <Link
              href="/projects"
              className="group relative inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium text-neutral-800 transition-all duration-200 hover:bg-amber-500/15 hover:text-amber-600 dark:text-white/80 dark:hover:bg-amber-500/15 dark:hover:text-amber-400"
            >
              <span className="relative">
                Projects
                <span className="absolute -bottom-0.5 left-0 h-[2px] w-0 bg-amber-600 transition-all duration-200 group-hover:w-full dark:bg-amber-400" />
              </span>
            </Link>

            <Link
              href="/art"
              className="group relative inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium text-neutral-800 transition-all duration-200 hover:bg-amber-500/15 hover:text-amber-600 dark:text-white/80 dark:hover:bg-amber-500/15 dark:hover:text-amber-400"
            >
              <span className="relative">
                Art &amp; Animation
                <span className="absolute -bottom-0.5 left-0 h-[2px] w-0 bg-amber-600 transition-all duration-200 group-hover:w-full dark:bg-amber-400" />
              </span>
            </Link>

            <Link
              href="/contact"
              className="group relative inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium text-neutral-800 transition-all duration-200 hover:bg-amber-500/15 hover:text-amber-600 dark:text-white/80 dark:hover:bg-amber-500/15 dark:hover:text-amber-400"
            >
              <span className="relative">
                Contact
                <span className="absolute -bottom-0.5 left-0 h-[2px] w-0 bg-amber-600 transition-all duration-200 group-hover:w-full dark:bg-amber-400" />
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-4 text-neutral-500 dark:text-neutral-400">
            <a
              href="https://github.com/qwertymyz"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-amber-500"
              title="GitHub @qwertymyz"
              aria-label="GitHub @qwertymyz"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
            <a
              href="https://instagram.com/boyofcelestial"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-amber-500"
              title="Instagram @boyofcelestial"
              aria-label="Instagram @boyofcelestial"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            <a
              href="https://instagram.com/qwertymyz"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-amber-500"
              title="Instagram @qwertymyz"
              aria-label="Instagram @qwertymyz"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between border-t border-neutral-100 pt-6 text-xs text-neutral-400 dark:border-neutral-900 md:flex-row">
          <p>© {new Date().getFullYear()} Digital Flipbook &amp; Frame. Built with NestJS, Next.js, FlipaClip &amp; MediBang.</p>
          <p className="mt-2 flex items-center gap-1 md:mt-0">
            Crafted with <Heart size={12} className="fill-amber-500 text-amber-500" /> for Systems &amp; Art
          </p>
        </div>
      </div>
    </footer>
  );
}
