import ContactForm from "@/components/ContactForm";
import Link from "next/link";

export default function ContattiPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-8">
        <h1 className="display text-3xl md:text-4xl font-bold">Contattaci</h1>
        <p className="text-neutral-300 mt-2">
          Domande sugli eventi, playtest o collaborazione? Scrivici qui sotto.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <ContactForm context="Contatti" />
        </div>

        <aside className="space-y-4">
          <div className="rounded-xl border border-neutral-800 p-4 bg-neutral-900/50">
            <div className="text-sm text-neutral-300">Email</div>
            <Link href="mailto:info@pdr.it" className="text-white hover:underline">
              lucaromano0798@gmail.com
            </Link>
          </div>
          <div className="rounded-xl border border-neutral-800 p-4 bg-neutral-900/50">
            <div className="text-sm text-neutral-300">Social</div>
            <div className="mt-2 flex gap-2">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 hover:bg-white/10">IG</a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 hover:bg-white/10">FB</a>
              <a href="https://discord.com" target="_blank" rel="noreferrer" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 hover:bg-white/10">DC</a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
