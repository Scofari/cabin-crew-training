"use client";

import { useState } from "react";
import type { NativePhrase } from "@/lib/types";
import { PronunciationPractice } from "./PronunciationPractice";

export function NativePhraseCard({ phrase }: { phrase: NativePhrase }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="card p-4">
      <p className="text-xs font-black uppercase text-academy-red">{phrase.category}</p>
      <p className="mt-2 text-sm text-slate-500">Basic: {phrase.basic}</p>
      <h3 className="mt-2 text-lg font-black text-academy-navy">{phrase.professional}</h3>
      <button className="focus-ring mt-3 rounded-md border border-slate-300 px-3 py-2 text-sm font-bold" onClick={() => setOpen((value) => !value)}>
        {open ? "Hide practice" : "Show practice"}
      </button>
      {open && (
        <div className="mt-3 space-y-3 rounded-lg bg-slate-50 p-4 text-sm text-slate-700">
          <p><strong>Meaning:</strong> {phrase.meaning}</p>
          <p><strong>When to use:</strong> {phrase.whenToUse}</p>
          <PronunciationPractice text={phrase.professional} />
        </div>
      )}
    </article>
  );
}
