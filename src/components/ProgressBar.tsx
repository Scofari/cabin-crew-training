export function ProgressBar({ label, value }: { label: string; value: number }) {
  const safeValue = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-3 text-sm font-semibold">
        <span>{label}</span>
        <span className="text-academy-red">{safeValue}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={safeValue}>
        <div className="h-full rounded-full bg-gradient-to-r from-academy-red via-academy-gold to-academy-navy transition-all" style={{ width: `${safeValue}%` }} />
      </div>
    </div>
  );
}
