import { events } from "@/lib/events";
import EventsGrid from "@/components/EventsGrid";

export default function EventiPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="display text-3xl md:text-4xl font-bold mb-2">Eventi</h1>
      <p className="text-neutral-300 mb-6">
        Archivio dei nostri progetti e anticipazioni del prossimo evento.
      </p>
      <EventsGrid items={events} />
    </div>
  );
}
