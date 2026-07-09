"use client";

import Link from "next/link";
import { StudyMission } from "@/components/StudyMission";
import { daysUntilDubaiTraining } from "@/lib/progress";
import { useProgress } from "@/hooks/useProgress";

export default function StudyPlanPage() {
  const { weakAreas } = useProgress();
  return (
    <div className="space-y-6">
      <section className="card p-6">
        <p className="text-xs font-black uppercase text-academy-red">Study Plan Until October 21</p>
        <h1 className="mt-2 text-4xl font-black text-academy-navy">{daysUntilDubaiTraining()} days to prepare</h1>
        <p className="mt-3 text-slate-700">Use short daily missions and rotate topics through the week.</p>
      </section>
      <div className="grid gap-6 lg:grid-cols-2">
        <StudyMission />
        <section className="card p-5">
          <h2 className="text-2xl font-black text-academy-navy">Weekly rotation</h2>
          <div className="mt-4 space-y-2">
            {["Safety & Security", "First Aid", "Service & Communication", "Flashcard review", "Listening practice", "Scenarios", "Interview and final exam"].map((item) => <div key={item} className="rounded-md bg-slate-50 p-3 font-semibold">{item}</div>)}
          </div>
        </section>
      </div>
      <section className="card p-5">
        <h2 className="text-2xl font-black text-academy-navy">Recommended next lesson</h2>
        <p className="mt-2 text-slate-700">Aircraft Parts and Zones is the best starting point for cabin vocabulary.</p>
        <Link href="/learn/safety-security/basic-terminology" className="focus-ring mt-4 inline-block rounded-md bg-academy-red px-4 py-3 font-black text-white">Open lesson</Link>
      </section>
      <section className="card p-5">
        <h2 className="text-2xl font-black text-academy-navy">Weak areas</h2>
        <div className="mt-3 flex flex-wrap gap-2">{(weakAreas.length ? weakAreas : ["No weak areas yet. Complete more activities."]).map((area) => <span key={area} className="rounded-md bg-rose-50 px-3 py-2 font-bold text-academy-red">{area}</span>)}</div>
      </section>
    </div>
  );
}
