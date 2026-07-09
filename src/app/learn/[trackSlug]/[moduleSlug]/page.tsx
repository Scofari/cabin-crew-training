import { notFound } from "next/navigation";
import { LessonCard } from "@/components/LessonCard";
import { tracks } from "@/data/modules";

export default async function ModulePage({ params }: { params: Promise<{ trackSlug: string; moduleSlug: string }> }) {
  const { trackSlug, moduleSlug } = await params;
  const track = tracks.find((item) => item.slug === trackSlug);
  const courseModule = track?.modules.find((item) => item.slug === moduleSlug);
  if (!track || !courseModule) notFound();
  return (
    <div className="space-y-6">
      <section className="card p-6">
        <p className="text-xs font-black uppercase text-academy-red">{track.title}</p>
        <h1 className="mt-2 text-4xl font-black text-academy-navy">{courseModule.title}</h1>
        <p className="mt-2 text-slate-700">{courseModule.summary}</p>
      </section>
      {courseModule.lessons.map((lesson) => <LessonCard key={lesson.id} lesson={lesson} />)}
    </div>
  );
}
