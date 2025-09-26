import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="display text-4xl font-bold">Pagina non trovata</h1>
      <p className="mt-3 text-neutral-300">Forse il link è cambiato o non esiste più.</p>
      <div className="mt-6">
        <Link href="/" className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-500">
          Torna alla Home
        </Link>
      </div>
    </div>
  );
}
