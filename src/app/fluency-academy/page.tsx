"use client";

import Link from "next/link";
import { useProgress } from "@/hooks/useProgress";
import { c1Readiness } from "@/lib/progress";

const flow = [
  ["Watch", "/video-learning", "Learn from curated public video lessons."],
  ["Learn", "/daily-vocabulary", "Build vocabulary and review words due today."],
  ["Practice", "/daily-training", "Run a timed daily training session."],
  ["Speak", "/speaking-lab", "Record answers and build fluency."],
  ["Test", "/quizzes", "Check understanding with graded items."],
  ["Review", "/coach", "Return to weak vocabulary and weak modules."]
] as const;

export default function FluencyAcademyPage() {
  const { scores, progress, weakAreas } = useProgress();
  return (
    <div className="space-y-6">
      <section className="rounded-lg bg-academy-navy p-6 text-white shadow-soft">
        <p className="text-sm font-black uppercase text-amber-200">Watch → Learn → Practice → Speak → Test → Review</p>
        <h1 className="mt-3 text-4xl font-black">Fluency Academy</h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-100">A serious Dubai preparation hub built around vocabulary, listening, speaking, testing, and review.</p>
      </section>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {flow.map(([title, href, description]) => (
          <Link key={href} href={href} className="focus-ring card p-5 hover:border-academy-red">
            <p className="text-xs font-black uppercase text-academy-red">{title}</p>
            <p className="mt-2 text-xl font-black text-academy-navy">{title}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
          </Link>
        ))}
      </section>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="card p-4"><p className="text-xs font-black uppercase text-academy-red">Words learned</p><p className="mt-2 text-2xl font-black">{Object.keys(progress.flashcards).length}</p></div>
        <div className="card p-4"><p className="text-xs font-black uppercase text-academy-red">Words due today</p><p className="mt-2 text-2xl font-black">{Math.max(0, 20 - Object.keys(progress.flashcards).length)}</p></div>
        <div className="card p-4"><p className="text-xs font-black uppercase text-academy-red">C1 readiness</p><p className="mt-2 text-2xl font-black">{c1Readiness(progress)}%</p></div>
        <div className="card p-4"><p className="text-xs font-black uppercase text-academy-red">Dubai readiness</p><p className="mt-2 text-2xl font-black">{scores.overall}%</p></div>
      </section>
      <section className="card p-5">
        <h2 className="text-2xl font-black text-academy-navy">Today’s focus</h2>
        <p className="mt-2 text-slate-700">{weakAreas[0] ?? "Keep moving through the flow and review your saved sessions."}</p>
      </section>
    </div>
  );
}

