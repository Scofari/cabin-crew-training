"use client";

import { useMemo } from "react";
import { AdvancedVocabularyCard } from "@/components/AdvancedVocabularyCard";
import { ListeningQuiz } from "@/components/ListeningQuiz";
import { useProgress } from "@/hooks/useProgress";
import { getDailyVocabulary } from "@/data/dailyVocabulary";

export default function DailyVocabularyPage() {
  const { recordStudySession, saveListeningScore } = useProgress();
  const daily = useMemo(() => getDailyVocabulary(), []);
  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-4xl font-black text-academy-navy">Daily Vocabulary</h1>
        <p className="mt-2 text-slate-700">10 new words, 5 review words, 3 phrases, and 1 listening task.</p>
      </section>
      <section className="grid gap-4 lg:grid-cols-2">
        {daily.vocab.map((card) => <AdvancedVocabularyCard key={card.id} card={card} />)}
      </section>
      <section className="card p-5">
        <h2 className="text-2xl font-black text-academy-navy">Review words</h2>
        <div className="mt-4 grid gap-3 lg:grid-cols-2">
          {daily.review.map((card) => <AdvancedVocabularyCard key={card.id} card={card} />)}
        </div>
      </section>
      <section className="card p-5">
        <h2 className="text-2xl font-black text-academy-navy">Three phrase warm-up</h2>
        <div className="mt-4 grid gap-3 lg:grid-cols-3">
          {daily.phrases.map((phrase) => (
            <article key={phrase.id} className="rounded-lg border border-slate-200 p-4">
              <p className="text-xs font-black uppercase text-academy-red">{phrase.category}</p>
              <p className="mt-2 font-bold text-academy-navy">{phrase.phrase}</p>
              <p className="mt-2 text-sm text-slate-600">{phrase.meaning}</p>
            </article>
          ))}
        </div>
      </section>
      <ListeningQuiz task={daily.listening} onScore={(score) => saveListeningScore(daily.listening.id, score)} />
      <button className="focus-ring rounded-md bg-academy-red px-5 py-4 font-black text-white" onClick={() => recordStudySession(15)}>Mark 15-minute session</button>
    </div>
  );
}
