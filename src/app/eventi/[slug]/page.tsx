// src/app/eventi/[slug]/page.tsx
import Image from "next/image";
import { notFound } from "next/navigation";
import { events } from "@/lib/events";
import KpiBar from "@/components/KpiBar";
import ImageGallery from "@/components/ImageGallery";
import SubscribeForm from "@/components/SubscribeForm";
import CopyLinkButton from "@/components/CopyLinkButton";
import { is } from "zod/locales";

export async function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export default async function EventoDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params; // <-- ATTENZIONE: await
  const ev = events.find((e) => e.slug === slug);
  if (!ev) return notFound();

  const isPlanned = ev.status === "planned";

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-8">
      <div className="mb-2">
        <span
          className={
            "inline-block text-xs px-2 py-1 rounded-full border " +
            (isPlanned
              ? "bg-amber-900/30 text-amber-300 border-amber-700/40"
              : "bg-neutral-800/60 text-neutral-300 border-neutral-700")
          }
        >
          {isPlanned ? "In costruzione" : "Concluso"}
        </span>
      </div>

      <header>
        <h1 className="display text-3xl md:text-4xl font-bold">{ev.title}</h1>
        <p className="mt-2 text-neutral-300">{ev.subtitle}</p>
      </header>

      <div className="relative w-full h-64 md:h-80 lg:h-96 rounded-xl overflow-hidden border border-neutral-800">
        {ev.hero ? (
          <Image
            src={ev.hero}
            alt={ev.title}
            fill
            className="object-cover"
            style={{ objectPosition: ev.imagePosition ?? "center" }}
            sizes="100vw"
            priority
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-neutral-800 to-neutral-700" />
        )}
      </div>

      <KpiBar
        players={ev.stats?.players}
        sessions={ev.stats?.sessions}
        satisfaction={ev.stats?.satisfaction}
      />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Panoramica</h2>
        <p className="text-neutral-300">
          Qui inseriremo il testo dell’evento: pitch, temi, strumenti di sicurezza
          e numeri chiave. (Sostituisci questo paragrafo quando hai i contenuti reali.)
        </p>
      </section>

      {ev.gallery && ev.gallery.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Gallery</h2>
          <ImageGallery images={ev.gallery} />
        </section>
      )}

      {isPlanned && (
        <section className="space-y-3">
         <h2 className="text-xl font-semibold">Partecipa al playtest</h2>
         <p className="text-neutral-300">
          Lascia la tua email, ti avvisiamo quando apriamo i playtest.
          </p>
          <SubscribeForm context={ev.title} />
        </section>
        )}

      {isPlanned && (
        <section className="space-y-3">
            <CopyLinkButton/>
        </section>
      )}
    </div>
  );
}
