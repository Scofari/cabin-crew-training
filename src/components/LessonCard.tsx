"use client";

import type { Lesson } from "@/lib/types";
import { HintBox } from "./HintBox";
import { QuizCard } from "./QuizCard";
import { useProgress } from "@/hooks/useProgress";

export function LessonCard({ lesson }: { lesson: Lesson }) {
  const { progress, markLessonComplete } = useProgress();
  const completed = progress.completedLessons.includes(lesson.id);
  return (
    <article className="card p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-2xl font-black text-academy-navy">{lesson.title}</h2>
          <p className="mt-2 leading-7 text-slate-700">{lesson.explanation}</p>
        </div>
        <button
          onClick={() => markLessonComplete(lesson.id)}
          className={`focus-ring rounded-md px-4 py-3 text-sm font-black ${completed ? "bg-emerald-100 text-emerald-700" : "bg-academy-red text-white"}`}
        >
          {completed ? "Completed" : "Mark complete"}
        </button>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <section className="rounded-lg bg-slate-50 p-4">
          <h3 className="font-black">Key vocabulary</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {lesson.vocabulary.map((word) => <span key={word} className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-slate-700">{word}</span>)}
          </div>
        </section>
        <section className="rounded-lg bg-rose-50 p-4">
          <h3 className="font-black">Cabin crew phrases</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            {lesson.phrases.map((phrase) => <li key={phrase}>{phrase}</li>)}
          </ul>
        </section>
      </div>
      <div className="mt-5">
        <HintBox>{lesson.hint}</HintBox>
      </div>
      <div className="mt-5">
        <QuizCard question={lesson.miniQuiz} onScore={() => undefined} />
      </div>
      <div className="mt-5 rounded-lg border border-slate-200 p-4">
        <h3 className="font-black">Scenario task</h3>
        <p className="mt-2 text-slate-700">{lesson.scenarioTask}</p>
      </div>
    </article>
  );
}
