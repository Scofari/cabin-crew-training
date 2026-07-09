"use client";

import { FinalExam } from "@/components/FinalExam";
import { finalExamQuestions } from "@/data/finalExam";
import { useProgress } from "@/hooks/useProgress";

export default function FinalExamPage() {
  const { progress, saveFinalExamBest } = useProgress();
  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-4xl font-black text-academy-navy">Final Exam</h1>
        <p className="mt-2 text-slate-700">30-question MVP assessment. Best saved score: <strong>{progress.finalExamBest}%</strong></p>
      </section>
      <FinalExam questions={finalExamQuestions} onComplete={saveFinalExamBest} />
    </div>
  );
}
