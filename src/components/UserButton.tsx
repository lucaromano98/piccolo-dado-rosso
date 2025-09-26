// src/components/UserButton.tsx
"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function UserButton() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <span className="text-sm text-neutral-300">…</span>;
  }

  // Non loggato -> link alla pagina di login
  if (!session) {
    return (
      <Link
        href="/accedi"
        className="rounded-lg bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-500"
      >
        Accedi
      </Link>
    );
  }

  // Loggato -> avatar + Esci
  return (
    <div className="flex items-center gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {session.user?.image && (
        <img
          src={session.user.image}
          alt={session.user?.name ?? "Avatar"}
          className="h-8 w-8 rounded-full"
        />
      )}
      <span className="text-sm hidden sm:inline">
        {session.user?.name ?? "Utente"}
      </span>
      <button
        onClick={() => signOut({ callbackUrl: "/accedi" })}
        className="rounded-lg border border-neutral-700 px-3 py-1.5 text-sm hover:bg-neutral-800"
      >
        Esci
      </button>
    </div>
  );
}
