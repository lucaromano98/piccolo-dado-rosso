// src/app/accedi/page.tsx
import Image from "next/image";
import LoginForm from "@/components/LoginForm";

export default function AccediPage() {
  return (
    <div className="min-h-[calc(100vh-3.5rem)] grid md:grid-cols-2">
      {/* SINISTRA: full height fino al footer */}
      <div className="relative overflow-hidden border-r border-neutral-800">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950 via-neutral-900 to-black" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "12px 12px",
          }}
        />
        <div className="relative z-10 p-10">
          <h2 className="display text-4xl font-bold leading-tight">Piccolo Dado Rosso</h2>
          <p className="mt-3 text-neutral-300 max-w-md">
            Vivi il LARP con storie intense, sicurezza al tavolo e community accogliente.
          </p>
        </div>

        {/* collage ancorato in basso */}
        <div className="absolute inset-x-0 bottom-8 z-10 flex justify-center gap-4">
          <div className="relative h-40 w-64 -rotate-6 overflow-hidden rounded-xl border border-white/20">
            <Image src="/hero/orrore.jpg" alt="Scena LARP 1" fill className="object-cover" />
          </div>
          <div className="relative h-48 w-72 rotate-4 overflow-hidden rounded-xl border border-white/20">
            <Image src="/hero/tony.jpg" alt="Scena LARP 2" fill className="object-cover" />
          </div>
          <div className="relative h-36 w-56 -rotate-2 overflow-hidden rounded-xl border border-white/20">
            <Image src="/hero/sanguis.jpg" alt="Scena LARP 3" fill className="object-cover" />
          </div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      </div>

      {/* DESTRA: card login */}
      <div className="flex items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 shadow-lg">
          <h1 className="text-2xl font-semibold">Accedi</h1>
          <p className="text-neutral-400 text-sm mt-1">Inserisci le tue credenziali o usa Google.</p>
          <div className="mt-6">
            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  );
}
