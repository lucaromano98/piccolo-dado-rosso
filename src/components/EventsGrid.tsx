"use client";
import { useState, useMemo } from "react";
import EventCard from "@/components/EventCard";
import type { EventItem, EventStatus } from "@/lib/events";

const tabs: Array<{ key: "all" | EventStatus; label: string }> = [
  { key: "all", label: "Tutti" },
  { key: "planned", label: "In costruzione" },
  { key: "concluded", label: "Conclusi" },
];

export default function EventsGrid({ items }: { items: EventItem[] }) {
  const [filter, setFilter] = useState<"all" | EventStatus>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return items;
    return items.filter(e => e.status === filter);
  }, [items, filter]);

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setFilter(t.key)}
            className={
              "px-3 py-1.5 rounded-lg text-sm border transition " +
              (filter === t.key
                ? "bg-red-600 text-white border-red-500"
                : "bg-neutral-900 text-neutral-200 border-neutral-700 hover:bg-neutral-800")
            }
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map(e => (
          <EventCard
            key={e.slug}
            title={e.title}
            subtitle={e.subtitle}
            status={e.status as "planned" | "concluded"}
            href={`/eventi/${e.slug}`}
            imageUrl={e.hero}
            imageAlt={e.title}
            imagePosition={e.imagePosition}
            ctaLabel="Vedi scheda"
          />
        ))}
      </div>
    </div>
  );
}
