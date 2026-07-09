"use client";

import { Badge } from "@/components/Badge";
import { ReadinessScore } from "@/components/ReadinessScore";
import { c1Readiness, listeningAccuracy, speakingPracticeMinutes, vocabularyRetention, weeklyStreak } from "@/lib/progress";
import { useProgress } from "@/hooks/useProgress";

export default function ProgressPage() {
  const { progress, scores, weakAreas, reset } = useProgress();
  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-4xl font-black text-academy-navy">Progress</h1>
        <p className="mt-2 text-slate-700">Readiness scores are study indicators, not certification or official training results.</p>
      </section>
      <div className="grid gap-6 lg:grid-cols-[420px_1fr]">
        <ReadinessScore scores={scores} />
        <section className="card p-5">
          <h2 className="text-2xl font-black text-academy-navy">Saved activity</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Badge label={`${progress.completedLessons.length} lessons complete`} active />
            <Badge label={`${Object.keys(progress.flashcards).length} flashcards reviewed`} active />
            <Badge label={`${Object.keys(progress.quizScores).length} quizzes answered`} active />
            <Badge label={`${Object.keys(progress.scenarioAnswers).length} scenarios saved`} active />
            <Badge label={`${Object.keys(progress.interviewAnswers).length} interview answers`} active />
            <Badge label={`Best exam ${progress.finalExamBest}%`} active={progress.finalExamBest > 0} />
            <Badge label={`${progress.speakingSessions} speaking sessions`} active />
            <Badge label={`${progress.videoCompletions.length} videos completed`} active />
            <Badge label={`${weeklyStreak(progress)} weekly sessions`} active />
            <Badge label={`${Math.round(progress.studyMinutes / 60)} study hours`} active />
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-xs font-black uppercase text-academy-red">Dubai readiness</p>
              <p className="mt-2 text-3xl font-black">{scores.overall}%</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-xs font-black uppercase text-academy-red">C1 readiness</p>
              <p className="mt-2 text-3xl font-black">{c1Readiness(progress)}%</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-xs font-black uppercase text-academy-red">Vocabulary retention</p>
              <p className="mt-2 text-3xl font-black">{vocabularyRetention(progress)}%</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-xs font-black uppercase text-academy-red">Listening accuracy</p>
              <p className="mt-2 text-3xl font-black">{listeningAccuracy(progress)}%</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-xs font-black uppercase text-academy-red">Speaking practice</p>
              <p className="mt-2 text-3xl font-black">{speakingPracticeMinutes(progress)} min</p>
            </div>
          </div>
          <h3 className="mt-6 font-black">Weak areas</h3>
          <p className="mt-2 text-slate-700">{weakAreas.length ? weakAreas.join(", ") : "Complete more practice to calculate weak areas."}</p>
          <button className="focus-ring mt-6 rounded-md border border-red-200 px-4 py-3 font-black text-academy-red" onClick={reset}>
            Reset local progress
          </button>
        </section>
      </div>
    </div>
  );
}
