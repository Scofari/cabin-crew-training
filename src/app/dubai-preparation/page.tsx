import Link from "next/link";
import { dubaiPreparationWeeks } from "@/data/dubaiPreparation";

export default function DubaiPreparationPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-lg bg-academy-navy p-6 text-white shadow-soft">
        <p className="text-sm font-black uppercase text-amber-200">12-week roadmap</p>
        <h1 className="mt-3 text-4xl font-black">Dubai Preparation Mode</h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-100">A structured runway to training with vocabulary, listening, speaking, and test targets every week.</p>
      </section>
      <div className="grid gap-4 lg:grid-cols-2">
        {dubaiPreparationWeeks.map((week) => (
          <article key={week.week} className="card p-5">
            <p className="text-xs font-black uppercase text-academy-red">Week {week.week}</p>
            <h2 className="mt-2 text-2xl font-black text-academy-navy">{week.title}</h2>
            <p className="mt-2 leading-6 text-slate-700">{week.goal}</p>
            <div className="mt-4 grid gap-2 rounded-lg bg-slate-50 p-4 text-sm text-slate-700">
              {week.dailyTasks.map((task) => <p key={task}>• {task}</p>)}
            </div>
            <h3 className="mt-4 font-black">Recommended sections</h3>
            <div className="mt-2 flex flex-wrap gap-2">{week.recommendedSections.map((section) => <span key={section} className="rounded-md bg-rose-50 px-3 py-2 text-sm font-bold text-academy-red">{section}</span>)}</div>
            <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-slate-700"><strong>Checkpoint:</strong> {week.reviewCheckpoint}</p>
          </article>
        ))}
      </div>
      <section className="card p-5">
        <h2 className="text-2xl font-black text-academy-navy">Start today</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/fluency-academy" className="focus-ring rounded-md bg-academy-red px-4 py-3 font-black text-white">Open fluency academy</Link>
          <Link href="/daily-training" className="focus-ring rounded-md border border-slate-300 px-4 py-3 font-black">Run a session</Link>
          <Link href="/resources" className="focus-ring rounded-md border border-slate-300 px-4 py-3 font-black">Open resources</Link>
        </div>
      </section>
    </div>
  );
}

