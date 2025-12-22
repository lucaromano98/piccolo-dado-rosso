export type EventStatus = "planned" | "concluded";

export type EventItem = {
  slug: string;
  title: string;
  subtitle: string;
  status: EventStatus;
  hero?: string;
  imagePosition?: string;
   stats?: {
    players?: number;     // totale partecipanti unici
    sessions?: number;    // numero di live/episodi
    satisfaction?: number; // % feedback positivi
  };
  startDate?: string; // "2023-06-10"
  endDate?: string;   // "2023-06-11"
  locationName?: string;
  locationAddressLocality?: string;
  locationAddressRegion?: string;
  locationAddressCountry?: string;
  gallery?: Array<{ src: string; alt?: string }>;
};


export const events: EventItem[] = [
  {
    slug: "campo-77",
    title: "Campo 77",
    subtitle: "Corri, Nasconditi, Prega.",
    status: "concluded",
    hero: "/images/campo77/hero.jpg",   
    imagePosition: "center 35%",
    stats: { players: 50, sessions: 37, satisfaction: 95 },
    startDate: "2017",
    endDate: "2025",
    locationName: "Il Tabor",
    locationAddressLocality: "Isernia",
    locationAddressRegion: "Campania",
    locationAddressCountry: "Italia",
    gallery: [
      { src: "/images/campo77/gallery1.jpg", alt: "Foto di scena 1" },
      { src: "/images/campo77/gallery2.jpg", alt: "Foto di scena 2" },
      { src: "/images/campo77/gallery3.jpg", alt: "Foto di scena 3" },
    ],

  },
  {
    slug: "greever",
    title: "Greever",
    subtitle: "Urban Fantasy nelle crepe del 2001.",
    status: "concluded",
    hero: "/images/greever/greeverbanner.jpg",
    imagePosition: "center 25%",
  },
  {
    slug: "nuovo-progetto",
    title: "Nuovo Progetto",
    subtitle: "In costruzione — cerchiamo playtester.",
    status: "planned",
    hero: "/images/sanguis/teaser.jpg",
    imagePosition: "center",
  },
];

// Utilità opzionale per le schede dinamiche:
export function getEventBySlug(slug: string) {
  return events.find(e => e.slug === slug) ?? null;
}
