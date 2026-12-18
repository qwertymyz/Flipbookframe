'use client';

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

const links = [
  { label: "Projects", href: "/projects" },
  { label: "Art & Animation", href: "/art" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    // The header is just a transparent, sticky wrapper; the floating pill is the <nav>.
    <header className="pointer-events-none sticky top-0 z-50 px-4 pt-4">
      <nav className="pointer-events-auto mx-auto flex max-w-6xl xl:max-w-7xl items-center justify-between rounded-full border border-neutral-200 bg-white/85 px-6 py-3 shadow-lg shadow-neutral-900/5 backdrop-blur-md transition-colors md:px-10 dark:border-neutral-800 dark:bg-neutral-950/85 dark:shadow-black/30">
        <Link href="/" className="font-display text-lg font-bold tracking-tight text-neutral-900 dark:text-white">
          Flipbook<span className="text-amber-500">&amp;</span>Frame
        </Link>

        <div className="flex items-center gap-8">
          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => {
              const active = isActive(l.href);
              return (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={`group relative block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 hover:bg-amber-500/10 hover:text-amber-500 ${
                      active
                        ? "bg-amber-500/10 text-amber-500"
                        : "text-neutral-700 dark:text-neutral-300"
                    }`}
                  >
                    {l.label}
                    {/* underline slides in on hover; stays on for the current route */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-4 bottom-1 h-0.5 origin-left rounded-full bg-amber-500 transition-transform duration-300 motion-reduce:transition-none ${
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-neutral-100 text-neutral-700 transition-colors hover:border-amber-400 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-amber-400"
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-700 transition-colors md:hidden dark:border-neutral-800 dark:text-neutral-300"
            >
              {open ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
      </nav>

      {open && (
        <ul className="pointer-events-auto absolute inset-x-4 top-full mt-2 mx-auto flex max-w-6xl xl:max-w-7xl flex-col gap-1 rounded-3xl border border-neutral-200 bg-white/95 p-3 shadow-lg shadow-neutral-900/5 backdrop-blur-md md:hidden dark:border-neutral-800 dark:bg-neutral-950/95 dark:shadow-black/30">
          {links.map((l) => {
            const active = isActive(l.href);
            return (
              <li key={l.label}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-amber-500/10 text-amber-500"
                      : "text-neutral-700 hover:bg-amber-500/10 hover:text-amber-500 dark:text-neutral-200"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </header>
  );
}
