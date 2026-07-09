"use client";

import { useState } from "react";
import type { Flashcard as FlashcardType, ReviewRating } from "@/lib/types";
import { PronunciationPractice } from "./PronunciationPractice";
import { SpacedRepetitionControls } from "./SpacedRepetitionControls";

export function Flashcard({ card, onReview }: { card: FlashcardType; onReview: (rating: ReviewRating) => void }) {
  const [show, setShow] = useState(false);
  return (
    <article className="card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-black uppercase text-academy-red">{card.category} · {card.difficulty}</p>
          <h2 className="mt-2 text-3xl font-black text-academy-navy">{card.term}</h2>
        </div>
        <button className="focus-ring rounded-md bg-rose-50 px-3 py-2 text-sm font-bold text-academy-red" onClick={() => setShow((value) => !value)}>
          {show ? "Hide" : "Show"}
        </button>
      </div>
      {show && (
        <div className="mt-5 space-y-4">
          <p className="text-lg leading-7 text-slate-700">{card.definition}</p>
          <p className="rounded-lg bg-slate-50 p-4 text-slate-700">{card.exampleSentence}</p>
          <PronunciationPractice text={card.term} />
          <SpacedRepetitionControls onReview={onReview} />
        </div>
      )}
    </article>
  );
}
