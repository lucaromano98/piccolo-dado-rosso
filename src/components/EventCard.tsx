// src/components/EventCard.tsx
import Link from "next/link";
import Image from "next/image";

type Status = "planned" | "concluded";

export default function EventCard({
  title,
  subtitle,
  status,
  href = "/eventi",
  imageUrl,
  imageAlt,
  imagePosition = "center",
  priority = false,
  ctaLabel = "Dettagli", // NEW
}: {
  title: string;
  subtitle: string;
  status: Status;
  href?: string;
  imageUrl?: string;
  imageAlt?: string;
  imagePosition?: string;
  priority?: boolean;
  ctaLabel?: string; // NEW
}) {
  const statusStyle =
    status === "planned"
      ? "bg-amber-900/30 text-amber-300 border-amber-700/40"
      : "bg-neutral-800/60 text-neutral-300 border-neutral-700";

  const statusLabel = status === "planned" ? "In costruzione" : "Concluso";

  return (
    <article className="display group rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900/60 hover:bg-neutral-900 transition">
      <div className="relative h-40 w-full md:h-48 lg:h-56">
        {imageUrl ? (
          <>
            <Image
              src={imageUrl}
              alt={imageAlt ?? title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
              style={{ objectPosition: imagePosition }}
              priority={priority}
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition" />
          </>
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-neutral-800 to-neutral-700" />
        )}
      </div>

      <div className="p-5 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className=" text-lg font-semibold">{title}</h3>
          <span className={`text-xs px-2 py-1 rounded-full border ${statusStyle}`}>
            {statusLabel}
          </span>
        </div>

        <p className="text-sm text-neutral-300">{subtitle}</p>

        <div className="pt-2">
          <Link
            href={href}
            className="inline-flex items-center justify-center rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white shadow-sm hover:bg-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900 transition"
          >
            {ctaLabel}
            <span aria-hidden className="ml-1">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
