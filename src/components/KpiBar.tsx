export default function KpiBar({
  players,
  sessions,
  satisfaction,
}: {
  players?: number;
  sessions?: number;
  satisfaction?: number; // percentuale 0-100
}) {
  const items = [
    { label: "Giocatori", value: players, suffix: "" },
    { label: "Sessioni", value: sessions, suffix: "" },
    { label: "Feedback", value: satisfaction, suffix: "%" },
  ].filter(i => i.value !== undefined);

  if (items.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {items.map((i) => (
        <div
          key={i.label}
          className="rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3"
        >
          <div className="text-sm text-neutral-400">{i.label}</div>
          <div className="text-2xl font-semibold">
            {i.value}
            {i.suffix}
          </div>
        </div>
      ))}
    </div>
  );
}
