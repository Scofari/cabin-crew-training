import { notFound } from "next/navigation";
import { ModuleCard } from "@/components/ModuleCard";
import { tracks } from "@/data/modules";

export default async function TrackPage({ params }: { params: Promise<{ trackSlug: string }> }) {
  const { trackSlug } = await params;
  const track = tracks.find((item) => item.slug === trackSlug);
  if (!track) notFound();
  return (
    <div className="space-y-6">
      <section className="card p-6">
        <p className="text-xs font-black uppercase text-academy-red">Track</p>
        <h1 className="mt-2 text-4xl font-black text-academy-navy">{track.title}</h1>
        <p className="mt-2 text-slate-700">{track.description}</p>
      </section>
      <div className="grid gap-4 md:grid-cols-2">{track.modules.map((module) => <ModuleCard key={module.id} module={module} trackSlug={track.slug} />)}</div>
    </div>
  );
}
