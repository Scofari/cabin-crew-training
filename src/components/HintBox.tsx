export function HintBox({ children }: { children: React.ReactNode }) {
  return (
    <aside className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
      <strong className="block text-academy-gold">Good to know</strong>
      {children}
    </aside>
  );
}
