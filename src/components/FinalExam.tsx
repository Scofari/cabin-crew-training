"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/lib/types";
import { QuizCard } from "./QuizCard";

export function FinalExam({ questions, onComplete }: { questions: QuizQuestion[]; onComplete: (score: number) => void }) {
  const [scores, setScores] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const total = Math.round(Object.values(scores).reduce((sum, score) => sum + score, 0) / questions.length);
  const result = total >= 85 ? "Ready" : total >= 70 ? "Good, revise weak areas" : "Needs more practice";
  return (
    <section className="space-y-4">
      <div className="card p-5">
        <h2 className="text-2xl font-black text-academy-navy">30-question MVP final exam</h2>
        <p className="mt-2 text-slate-700">Answer each item, then submit for your best saved score. The architecture can expand to 100 questions later.</p>
      </div>
      {questions.map((question) => (
        <QuizCard key={question.id} question={question} onScore={(score) => setScores((current) => ({ ...current, [question.id]: score }))} />
      ))}
      <div className="card p-5">
        <button className="focus-ring rounded-md bg-academy-red px-5 py-3 font-black text-white" onClick={() => { setSubmitted(true); onComplete(total); }}>Submit final exam</button>
        {submitted && (
          <div className="mt-4 rounded-lg bg-slate-50 p-4">
            <p className="text-3xl font-black text-academy-navy">{total}%</p>
            <p className="mt-1 font-bold text-academy-red">{result}</p>
            <p className="mt-2 text-slate-700">Review unanswered or incorrect questions and revisit weak categories in quizzes and flashcards.</p>
          </div>
        )}
      </div>
    </section>
  );
}
