"use client";

import Link from "next/link";
import { c1Readiness, listeningAccuracy, speakingPracticeMinutes, weeklyStreak } from "@/lib/progress";
import { useProgress } from "@/hooks/useProgress";

export default function CoachPage() {
  const { progress, weakAreas, scores } = useProgress();
  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-4xl font-black text-academy-navy">Personal Coach</h1>
        <p className="mt-2 text-slate-700">A quick dashboard for weak vocabulary, weak modules, and suggested next steps.</p>
      </section>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="card p-4">
          <p className="text-xs font-black uppercase text-academy-red">Weak vocabulary</p>
          <p className="mt-2 text-2xl font-black">{weakAreas.length}</p>
        </div>
        <div className="card p-4">
          <p className="text-xs font-black uppercase text-academy-red">Weekly streak</p>
          <p className="mt-2 text-2xl font-black">{weeklyStreak(progress)}</p>
        </div>
        <div className="card p-4">
          <p className="text-xs font-black uppercase text-academy-red">Study hours</p>
          <p className="mt-2 text-2xl font-black">{Math.round(progress.studyMinutes / 60)}</p>
        </div>
        <div className="card p-4">
          <p className="text-xs font-black uppercase text-academy-red">C1 readiness</p>
          <p className="mt-2 text-2xl font-black">{c1Readiness(progress)}%</p>
        </div>
      </section>
      <section className="grid gap-4 md:grid-cols-3">
        <div className="card p-4">
          <p className="text-xs font-black uppercase text-academy-red">Listening accuracy</p>
          <p className="mt-2 text-2xl font-black">{listeningAccuracy(progress)}%</p>
        </div>
        <div className="card p-4">
          <p className="text-xs font-black uppercase text-academy-red">Speaking minutes</p>
          <p className="mt-2 text-2xl font-black">{speakingPracticeMinutes(progress)}</p>
        </div>
        <div className="card p-4">
          <p className="text-xs font-black uppercase text-academy-red">Dubai readiness</p>
          <p className="mt-2 text-2xl font-black">{scores.overall}%</p>
        </div>
      </section>
      <section className="card p-5">
        <h2 className="text-2xl font-black text-academy-navy">Suggested focus</h2>
        <p className="mt-2 text-slate-700">{weakAreas[0] ?? "Keep building consistency and test yourself weekly."}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/daily-vocabulary" className="focus-ring rounded-md bg-academy-red px-4 py-3 font-black text-white">
            Review vocabulary
          </Link>
          <Link href="/speaking-lab" className="focus-ring rounded-md border border-slate-300 px-4 py-3 font-black">
            Practice speaking
          </Link>
          <Link href="/daily-training" className="focus-ring rounded-md border border-slate-300 px-4 py-3 font-black">
            Open session
          </Link>
        </div>
        <p className="mt-4 text-sm text-slate-600">Dubai readiness: {scores.overall}% · C1 readiness: {c1Readiness(progress)}%</p>
      </section>
    </div>
  );
}
