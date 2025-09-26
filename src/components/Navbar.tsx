// src/components/Navbar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import UserButton from "@/components/UserButton";

function D20Icon({
  className = "h-6 w-6",
  strokeWidth = 1.6,
  showNumber = false,
}: { className?: string; strokeWidth?: number; showNumber?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* contorno icosaedro (proiezione classica a rombo) */}
      <polygon points="12 2, 21 8, 19 20, 12 22, 5 20, 3 8" />
      {/* nervature/triangoli */}
      <path d="M12 2V22M3 8H21M5 20H19" />
      <path d="M3 8l9 5 9-5M5 20l7-7 7 7" />
      {showNumber && (
        <text x="12" y="14" textAnchor="middle" fontSize="6" fill="currentColor" stroke="none">
          20
        </text>
      )}
    </svg>
  );
}


const links = [
  { href: "/", label: "Home" },
  { href: "/eventi", label: "Eventi" },
  { href: "/chi-siamo", label: "Chi siamo" },
  { href: "/contatti", label: "Contatti" },
  { href: "/iscriviti", label: "Iscriviti" },
];

function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link
      href={href}
      className={
        "group relative inline-block px-1 py-1 text-sm transition-colors " +
        (active ? "text-white" : "text-neutral-300 hover:text-white")
      }
    >
      {label}
      <span
        className={
          "absolute left-0 -bottom-0.5 h-[2px] w-full origin-left scale-x-0 rounded bg-red-500 transition-transform group-hover:scale-x-100 " +
          (active ? "scale-x-100" : "")
        }
      />
    </Link>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={
        "sticky top-0 z-50 w-full border-b transition-colors " +
        (scrolled
          ? "border-white/10 bg-neutral-950/60 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/40"
          : "border-transparent bg-transparent backdrop-blur-0")
      }
    >
      <nav className="mx-auto max-w-6xl h-14 px-4 flex items-center justify-between">
        {/* Brand con D20 */}
       <Link href="/" className="flex items-center gap-2 font-semibold tracking-wide">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-red-600 ring-1 ring-red-400/50 shadow">
            <D20Icon className="h-4 w-4 text-white" showNumber/>
          </span>
          <span className="display text-red-800 bold hidden sm:inline">Piccolo Dado Rosso</span>
          <span className="sm:hidden">PDR</span>
        </Link>

        {/* Links (desktop) */}
        <ul className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <li key={l.href}>
              <NavLink href={l.href} label={l.label} />
            </li>
          ))}
        </ul>

        {/* Azioni a destra */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/eventi"
            className="inline-flex items-center rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white/90 hover:bg-white/10"
          >
            Eventi
          </Link>
          <UserButton />
        </div>

        {/* Hamburger (mobile) */}
        <button
          aria-label="Apri menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white hover:bg-white/10"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            {open ? (
              <path fill="currentColor" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path fill="currentColor" d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={
          "md:hidden fixed inset-0 z-40 transition " +
          (open ? "pointer-events-auto" : "pointer-events-none")
        }
      >
        <div
          className={
            "absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity " +
            (open ? "opacity-100" : "opacity-0")
          }
          onClick={() => setOpen(false)}
        />
        <aside
          className={
            "absolute right-0 top-0 h-full w-72 bg-neutral-950 border-l border-white/10 p-4 transition-transform " +
            (open ? "translate-x-0" : "translate-x-full")
          }
        >
          <div className="flex items-center justify-between mb-4">
            <div className="font-semibold">Menu</div>
            <button
              aria-label="Chiudi menu"
              onClick={() => setOpen(false)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/10 bg-white/5 hover:bg-white/10"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <ul className="space-y-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="block rounded-lg px-3 py-2 text-sm text-neutral-200 hover:bg-white/5"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 border-t border-white/10 pt-4">
            <UserButton />
          </div>
        </aside>
      </div>
    </header>
  );
}
