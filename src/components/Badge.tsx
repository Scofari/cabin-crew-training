export function Badge({ label, active = false }: { label: string; active?: boolean }) {
  return (
    <span className={`inline-flex items-center rounded-md border px-3 py-2 text-sm font-bold ${active ? "border-amber-300 bg-amber-50 text-academy-gold" : "border-slate-200 bg-white text-slate-500"}`}>
      {label}
    </span>
  );
}
