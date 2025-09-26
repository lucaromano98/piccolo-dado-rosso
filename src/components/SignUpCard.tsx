// src/components/SignUpCard.tsx
"use client";

import { useSession, signOut } from "next-auth/react";
import SubscribeForm from "@/components/SubscribeForm";

export default function SignUpCard() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-6">
        Caricamento…
      </div>
    );
  }

  const user = session?.user;

  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-6 space-y-6 max-w-xl">
      {/* Se sei loggato, mostro un riepilogo e precompilo i campi del form */}
      {user && (
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {user.image && <img src={user.image} alt="avatar" className="h-10 w-10 rounded-full" />}
            <div>
              <div className="font-semibold leading-tight">{user.name ?? "Utente"}</div>
              <div className="text-sm text-neutral-300 leading-tight">{user.email}</div>
            </div>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/iscriviti" })}
            className="rounded-lg border border-neutral-700 px-3 py-1.5 text-sm hover:bg-neutral-800"
          >
            Esci
          </button>
        </div>
      )}

        {/* Form di iscrizione */}
      <SubscribeForm
        context="Iscriviti"
        initialEmail={user?.email ?? ""}
        initialName={user?.name ?? ""}
      />
    </div>
  );
}
