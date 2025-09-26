// src/app/page.tsx
import Link from "next/link";
import HeroCarousel, { type Slide } from "@/components/HeroCarousel";
import EventCard from "@/components/EventCard";


export default function Home() {
  // --- CARD IN HOME ---
  const events = [
    {
      slug: "campo-77",
      title: "Campo 77",
      subtitle: "Corri, Nasconditi, Prega.",
      status: "concluded" as const,
      href: "/eventi/campo-77", // link diretto alla scheda
      imageUrl: "/images/campo77/hero.jpg",
      imageAlt: "Banner di Campo 77",
      imagePosition: "center 35%",
      ctaLabel: "Rivivi l'evento",
    },
    {
      slug: "greever",
      title: "Greever",
      subtitle: "Urban Fantasy nelle crepe del 2001.",
      status: "concluded" as const,
      href: "/eventi/greever", // link diretto alla scheda
      imageUrl: "/images/greever/greeverbanner.jpg",
      imageAlt: "Banner di Greever",
      imagePosition: "center 25%",
      ctaLabel: "Rivivi l'evento",
    },
    {
      slug: "nuovo-progetto",
      title: "Nuovo Progetto",
      subtitle: "Teaser del prossimo evento — cerchiamo playtester.",
      status: "planned" as const,
      href: "/eventi/nuovo-progetto", // link diretto alla scheda
      imageUrl:  "/images/sanguis/teaser.jpg",
      imageAlt: undefined,
      imagePosition: "center",
      ctaLabel: "Scopri di più",
    },
  ];

  // --- SLIDES DEL CAROSELLO (usiamo i tuoi file in /public/hero) ---
  const slides: Slide[] = [
    {
      src: "/hero/orrore.jpg",
      alt: "Campo 77 — atmosfere post-apocalittiche",
      heading: "Campo 77",
      subheading: "Corri, Nasconditi, Prega.",
      cta: { label: "Scopri Campo 77", href: "/eventi/campo-77" },
      imagePosition: "center 35%",
    },
    {
      src: "/hero/tony.jpg",
      alt: "Greever — scena in sala con giocatori",
      heading: "Greever",
      subheading: "Per rendervi la vita, un po' meno smooth.",
      cta: { label: "Rivivi la follia", href: "/eventi/greever" },
      imagePosition: "center 25%",
    },
    {
      src: "/hero/sanguis.jpg",
      alt: "Nuovo progetto — teaser",
      heading: "COMING SOON",
      subheading: "In costruzione",
      cta: { label: "Resta aggiornato", href: "/eventi/nuovo-progetto" },
      imagePosition: "center",
    },
  ];

  return (
    <>
      {/* Carosello hero */}
      <HeroCarousel slides={slides} />

      {/* Hero testuale (sotto il carosello) */}
      <section className="mx-auto max-w-6xl px-4 py-20 text-center">
        <h1 className="display text-4xl md:text-5xl font-bold text-red-800">
          Piccolo Dado Rosso
        </h1>
        <p className="display mt-4 text-neutral-300">
          Abbiamo raccontato mondi. Ora ne stiamo creando uno nuovo.
        </p>
        <div className="mt-6">
          <Link
            href="/eventi"
            className="display inline-flex items-center gap-2 rounded-xl px-4 py-2 bg-red-600 hover:bg-red-500 text-white"
          >
            Vai agli Eventi
          </Link>
        </div>
      </section>

      {/* Griglia eventi */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-2xl font-semibold">I nostri eventi</h2>
          <Link
            href="/eventi"
            className="display text-sm text-neutral-300 hover:text-white"
          >
            Vedi archivio →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.map((e) => (
            <EventCard key={e.slug} {...e} />
          ))}
        </div>
      </section>
    </>
  );
}
