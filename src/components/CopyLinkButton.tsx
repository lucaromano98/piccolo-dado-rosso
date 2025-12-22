"use client";
import { useState } from "react";

export default function CopyLinkButton({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // opzionale: fallback o toast errore
    }
  }

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={handleCopy}
        className={
          "inline-flex items-center rounded-lg border border-neutral-700 px-3 py-1.5 text-sm hover:bg-neutral-800 " +
          className
        }
      >
        Copia link
      </button>
      {copied && <span className="text-xs text-green-400">Copiato!</span>}
    </div>
  );
}
