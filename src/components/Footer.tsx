"use client";
import Link from "next/link";

function D20Icon({ className="h-5 w-5" }:{className?:string}) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2, 21 8, 19 20, 12 22, 5 20, 3 8" />
      <path d="M12 2V22M3 8H21M5 20H19" />
      <path d="M3 8l9 5 9-5M5 20l7-7 7 7" />
    </svg>
  );
}

function SocialLink({ href, label, children }:{href:string;label:string;children:React.ReactNode}) {
  return (
    <a href={href} aria-label={label} target="_blank" rel="noopener noreferrer"
       className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 hover:bg-white/10">
      {children}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="mt-0 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-8 md:grid-cols-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 font-semibold">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-red-600 ring-1 ring-red-400/40">
              <D20Icon className="h-4 w-4 text-white" />
            </span>
            <span>Piccolo Dado Rosso</span>
          </div>
          <p className="text-sm text-neutral-400">
            Perche immaginare un mondo quando puoi viverlo.
          </p>
        </div>

        <div>
          <div className="text-sm font-semibold mb-2">Sito</div>
          <ul className="space-y-1 text-sm">
            <li><Link className="hover:underline" href="/">Home</Link></li>
            <li><Link className="hover:underline" href="/eventi">Eventi</Link></li>
            <li><Link className="hover:underline" href="/iscriviti">Iscriviti</Link></li>
            <li><Link className="hover:underline" href="/chi-siamo">Chi siamo</Link></li>
            <li><Link className="hover:underline" href="/contatti">Contatti</Link></li>
          </ul>
        </div>

        <div>
          <div className="text-sm font-semibold mb-2">Legale</div>
          <ul className="space-y-1 text-sm">
            <li><Link className="hover:underline" href="/privacy">Privacy</Link></li>
            <li><Link className="hover:underline" href="/termini">Termini</Link></li>
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <div className="text-sm font-semibold">Seguici</div>
          <div className="flex gap-2">
            <SocialLink href="https://instagram.com" label="Instagram">
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10a5 5 0 0 0 0-10zm6.5-.75a1.25 1.25 0 1 0 0 2.5a1.25 1.25 0 0 0 0-2.5zM12 9a3 3 0 1 1 0 6a3 3 0 0 1 0-6z"/></svg>
            </SocialLink>
            <SocialLink href="https://facebook.com" label="Facebook">
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M13 21v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3V2h-3a5 5 0 0 0-5 5v3H6v4h3v8z"/></svg>
            </SocialLink>
            <SocialLink href="https://discord.com" label="Discord">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M20 5.3A17.5 17.5 0 0 0 15.9 4l-.2.4c1.8.5 2.7 1.1 3.6 1.9c-1.6-.8-3.1-1.2-4.6-1.4a12 12 0 0 0-2.4 0C11 5 9.5 5.4 7.9 6.3c.9-.8 1.8-1.4 3.6-1.9L11.3 4A17.5 17.5 0 0 0 4 5.3C2.5 7.5 2 9.5 2 11.5S2.5 15.5 4 17.7A17.5 17.5 0 0 0 9.1 20l.3-.5c-2-.6-3.1-1.5-4.3-2.6c1.6 1 3.2 1.5 4.9 1.7c1.6.2 3.2.2 4.8 0c1.7-.2 3.3-.7 4.9-1.7c-1.2 1.1-2.3 2-4.3 2.6l.3.5a17.5 17.5 0 0 0 5.1-2.3c1.5-2.2 2-4.2 2-6.2s-.5-4-2-6.2M9.5 14a1.5 1.5 0 1 1 0-3a1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3a1.5 1.5 0 0 1 0 3"/></svg>
            </SocialLink>
            <a href="mailto:info@pdr.it" className="text-sm underline text-neutral-300 hover:text-white ml-2">info@pdr.it</a>
          </div>
          <div>
            <Link href="/iscriviti" className="inline-flex items-center rounded-lg bg-red-600 px-3 py-1.5 text-sm text-white hover:bg-red-500">
              Iscriviti
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-4 text-xs text-neutral-400 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Piccolo Dado Rosso — tutti i diritti riservati.</span>
          <span>Made with ♥ for LARP.</span>
        </div>
      </div>
    </footer>
  );
}
