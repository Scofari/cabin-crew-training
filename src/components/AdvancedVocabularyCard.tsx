"use client";

import { useState } from "react";
import type { AdvancedVocabularyCard as AdvancedVocabularyCardType } from "@/lib/types";

export function AdvancedVocabularyCard({ card }: { card: AdvancedVocabularyCardType }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="card p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-black uppercase text-academy-red">{card.category} · {card.difficulty}</p>
          <h3 className="mt-1 text-xl font-black text-academy-navy">{card.term}</h3>
          <p className="mt-1 text-sm text-slate-500">/{card.pronunciation}/</p>
        </div>
        <button className="focus-ring rounded-md border border-slate-300 px-3 py-2 text-sm font-bold" onClick={() => setOpen((value) => !value)}>
          {open ? "Less" : "Details"}
        </button>
      </div>
      <p className="mt-3 leading-6 text-slate-700">{card.definition}</p>
      {open && (
        <div className="mt-4 space-y-3 rounded-lg bg-slate-50 p-4 text-sm text-slate-700">
          <p><strong>Example:</strong> {card.exampleSentence}</p>
          <p><strong>B2:</strong> {card.b2Explanation}</p>
          <p><strong>C1:</strong> {card.c1Explanation}</p>
          <p><strong>Synonym:</strong> {card.synonym}{card.opposite ? ` · Opposite: ${card.opposite}` : ""}</p>
        </div>
      )}
    </article>
  );
}
