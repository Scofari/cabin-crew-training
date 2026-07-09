"use client";

import type { PhraseEntry } from "@/lib/types";
import { PronunciationPractice } from "./PronunciationPractice";

export function PhraseBankCard({ phrase, onFeedback }: { phrase: PhraseEntry; onFeedback: (feedback: string) => void }) {
  return (
    <article className="card p-5">
      <p className="text-xs font-black uppercase text-academy-red">{phrase.category}</p>
      <h2 className="mt-2 text-xl font-black text-academy-navy">{phrase.phrase}</h2>
      <p className="mt-3 text-slate-700"><strong>Meaning:</strong> {phrase.meaning}</p>
      <p className="mt-2 text-slate-700"><strong>When to use:</strong> {phrase.whenToUse}</p>
      <div className="mt-4"><PronunciationPractice text={phrase.phrase} onFeedback={onFeedback} /></div>
    </article>
  );
}
