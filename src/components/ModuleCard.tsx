import Link from "next/link";
import type { Module } from "@/lib/types";

export function ModuleCard({ module, trackSlug }: { module: Module; trackSlug: string }) {
  return (
    <Link href={`/learn/${trackSlug}/${module.slug}`} className="card focus-ring block p-5 transition hover:-translate-y-0.5 hover:border-rose-200">
      <p className="text-xs font-black uppercase tracking-wide text-academy-red">{module.topics.length} topics</p>
      <h3 className="mt-2 text-xl font-black text-academy-navy">{module.title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{module.summary}</p>
    </Link>
  );
}
