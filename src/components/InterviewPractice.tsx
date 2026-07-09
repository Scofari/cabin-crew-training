"use client";

import { useState } from "react";
import type { InterviewQuestion } from "@/lib/types";

export function InterviewPractice({ item, initialAnswer = "", onSave }: { item: InterviewQuestion; initialAnswer?: string; onSave: (answer: string) => void }) {
  const [answer, setAnswer] = useState(initialAnswer);
  return (
    <article className="card p-5">
      <h2 className="text-xl font-black text-academy-navy">{item.question}</h2>
      <p className="mt-3 rounded-lg bg-rose-50 p-4 text-slate-700"><strong>STAR guide:</strong> {item.starGuide}</p>
      <p className="mt-3 rounded-lg bg-slate-50 p-4 text-slate-700"><strong>Example B2 answer:</strong> {item.exampleAnswer}</p>
      <label className="mt-4 block">
        <span className="font-bold">Your answer</span>
        <textarea className="focus-ring mt-2 min-h-32 w-full rounded-md border border-slate-300 px-3 py-3" value={answer} onChange={(event) => setAnswer(event.target.value)} />
      </label>
      <div className="mt-3 flex flex-wrap gap-2">{item.checklist.map((check) => <span key={check} className="rounded-md border border-slate-200 px-3 py-2 text-sm">{check}</span>)}</div>
      <button className="focus-ring mt-4 rounded-md bg-academy-red px-4 py-3 text-sm font-black text-white" onClick={() => onSave(answer)}>Save answer</button>
    </article>
  );
}
