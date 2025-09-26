"use client";

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="display text-4xl font-bold">Ops, qualcosa è andato storto</h1>
      <p className="mt-3 text-neutral-300">{error.message || "Errore inatteso"}</p>
      <button onClick={() => reset()} className="mt-6 rounded-lg border border-neutral-700 px-4 py-2 hover:bg-neutral-800">
        Riprova
      </button>
    </div>
  );
}
