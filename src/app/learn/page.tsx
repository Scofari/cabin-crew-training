import Link from "next/link";
import { ModuleCard } from "@/components/ModuleCard";
import { tracks } from "@/data/modules";

export default function LearnPage() {
  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-4xl font-black text-academy-navy">Learn</h1>
        <p className="mt-2 text-slate-700">Choose a track, study lessons, and mark progress locally.</p>
      </section>
      {tracks.map((track) => (
        <section key={track.id} className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-black text-academy-navy">{track.title}</h2>
              <p className="text-slate-600">{track.description}</p>
            </div>
            <Link href={`/learn/${track.slug}`} className="focus-ring rounded-md bg-academy-red px-4 py-3 text-center font-black text-white">Open track</Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{track.modules.map((module) => <ModuleCard key={module.id} module={module} trackSlug={track.slug} />)}</div>
        </section>
      ))}
    </div>
  );
}
