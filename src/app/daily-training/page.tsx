"use client";

import { useMemo, useState } from "react";
import { Flashcard } from "@/components/Flashcard";
import { QuizCard } from "@/components/QuizCard";
import { ListeningQuiz } from "@/components/ListeningQuiz";
import { advancedVocabulary } from "@/data/advancedVocabulary";
import { listeningTasks } from "@/data/listening";
import { useProgress } from "@/hooks/useProgress";

export default function DailyTrainingPage() {
  const [minutes, setMinutes] = useState<15 | 30 | 60>(15);
  const { recordStudySession, saveQuizScore, saveListeningScore } = useProgress();
  const selected = useMemo(() => advancedVocabulary.slice(0, minutes === 15 ? 3 : minutes === 30 ? 6 : 10), [minutes]);
  const listening = listeningTasks[minutes === 15 ? 0 : minutes === 30 ? 1 : 2];
  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-4xl font-black text-academy-navy">Daily Training Mode</h1>
        <p className="mt-2 text-slate-700">Auto-build a 15, 30, or 60 minute session.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {[15, 30, 60].map((item) => <button key={item} className={`focus-ring rounded-md px-4 py-3 font-black ${minutes === item ? "bg-academy-red text-white" : "border border-slate-300"}`} onClick={() => setMinutes(item as 15 | 30 | 60)}>{item} min</button>)}
        </div>
      </section>
      <section className="grid gap-4 lg:grid-cols-2">{selected.map((card) => <Flashcard key={card.id} card={{ id: card.id, term: card.term, definition: card.definition, exampleSentence: card.exampleSentence, category: card.category, difficulty: card.difficulty }} onReview={() => undefined} />)}</section>
      <QuizCard question={{ id: "daily-quiz", type: "multiple-choice", category: "Daily Training", prompt: "Which learning step comes after watch and learn?", options: [{ id: "a", text: "Practice" }, { id: "b", text: "Ignore" }, { id: "c", text: "Stop" }], answer: "a", explanation: "The V2 model emphasizes watch → learn → practice → speak → test → review.", hints: ["Think of the flow.", "Practice comes after learn.", "The model is active, not passive."] }} onScore={(score) => saveQuizScore("daily-quiz", score)} />
      <ListeningQuiz task={listening} onScore={(score) => saveListeningScore(listening.id, score)} />
      <button className="focus-ring rounded-md bg-academy-red px-5 py-4 font-black text-white" onClick={() => recordStudySession(minutes)}>Complete {minutes}-minute session</button>
    </div>
  );
}
