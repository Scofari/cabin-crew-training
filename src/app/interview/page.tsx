"use client";

import { InterviewPractice } from "@/components/InterviewPractice";
import { interviewQuestions } from "@/data/interview";
import { useProgress } from "@/hooks/useProgress";

export default function InterviewPage() {
  const { progress, saveInterviewAnswer } = useProgress();
  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-4xl font-black text-academy-navy">Interview Coach</h1>
        <p className="mt-2 text-slate-700">12 cabin crew interview questions with STAR guidance and saved local answers.</p>
      </section>
      <div className="space-y-4">{interviewQuestions.map((item) => <InterviewPractice key={item.id} item={item} initialAnswer={progress.interviewAnswers[item.id] ?? ""} onSave={(answer) => saveInterviewAnswer(item.id, answer)} />)}</div>
    </div>
  );
}
