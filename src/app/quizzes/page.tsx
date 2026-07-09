"use client";

import { useState } from "react";
import { QuizCard } from "@/components/QuizCard";
import { quizQuestions } from "@/data/quizzes";
import { useProgress } from "@/hooks/useProgress";

export default function QuizzesPage() {
  const [category, setCategory] = useState("All");
  const { saveQuizScore } = useProgress();
  const categories = ["All", ...Array.from(new Set(quizQuestions.map((question) => question.category)))];
  const questions = quizQuestions.filter((question) => category === "All" || question.category === category);
  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-4xl font-black text-academy-navy">Quizzes</h1>
        <p className="mt-2 text-slate-700">50 MVP questions with hints, feedback, retry, and saved scores.</p>
      </section>
      <label className="block max-w-sm font-bold">Category<select className="focus-ring mt-1 w-full rounded-md border border-slate-300 p-3" value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
      <div className="space-y-4">{questions.map((question) => <QuizCard key={question.id} question={question} onScore={(score) => saveQuizScore(question.id, score)} />)}</div>
    </div>
  );
}
