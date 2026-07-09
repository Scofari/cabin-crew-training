import Link from "next/link";
import { advancedTrainingModules } from "@/data/advancedVocabulary";

export default function C1PreparationPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-lg bg-academy-navy p-6 text-white shadow-soft">
        <p className="text-sm font-black uppercase text-amber-200">C1 Preparation Mode</p>
        <h1 className="mt-3 text-4xl font-black">C1 Preparation</h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-100">Advanced vocabulary, professional communication, complex listening, interview mastery, and polished writing for training readiness.</p>
      </section>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {advancedTrainingModules.map((module) => (
          <article key={module.id} className="card p-4">
            <p className="text-xs font-black uppercase text-academy-red">C1 track</p>
            <h2 className="mt-2 text-lg font-black text-academy-navy">{module.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{module.summary}</p>
          </article>
        ))}
      </section>
      <section className="card p-5">
        <h2 className="text-2xl font-black text-academy-navy">Recommended next steps</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/advanced-training" className="focus-ring rounded-md bg-academy-red px-4 py-3 font-black text-white">Advanced training</Link>
          <Link href="/video-learning" className="focus-ring rounded-md border border-slate-300 px-4 py-3 font-black">Watch and learn</Link>
          <Link href="/speaking-lab" className="focus-ring rounded-md border border-slate-300 px-4 py-3 font-black">Speaking lab</Link>
        </div>
      </section>
    </div>
  );
}

