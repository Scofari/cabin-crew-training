"use client";

import { useState } from "react";
import type { Scenario } from "@/lib/types";

export function ScenarioTrainer({ scenario, onSave }: { scenario: Scenario; onSave: (answer: string, score: number) => void }) {
  const [choice, setChoice] = useState("");
  const [answer, setAnswer] = useState("");
  const [show, setShow] = useState(false);
  const correct = choice === scenario.bestChoiceId;
  const score = (correct ? 60 : 20) + Math.min(40, answer.trim().split(/\s+/).filter(Boolean).length * 4);
  return (
    <article className="card p-5">
      <p className="text-xs font-black uppercase text-academy-red">{scenario.category}</p>
      <h2 className="mt-2 text-xl font-black text-academy-navy">{scenario.situation}</h2>
      <div className="mt-4 space-y-2">
        {scenario.choices.map((option) => (
          <label key={option.id} className="flex gap-3 rounded-md border border-slate-200 p-3">
            <input type="radio" name={scenario.id} checked={choice === option.id} onChange={() => setChoice(option.id)} />
            <span>{option.text}</span>
          </label>
        ))}
      </div>
      <label className="mt-4 block">
        <span className="font-bold">Written response</span>
        <textarea className="focus-ring mt-2 min-h-28 w-full rounded-md border border-slate-300 px-3 py-3" value={answer} onChange={(event) => setAnswer(event.target.value)} placeholder="Write a calm professional response..." />
      </label>
      <button className="focus-ring mt-4 rounded-md bg-academy-red px-4 py-3 text-sm font-black text-white" onClick={() => { setShow(true); onSave(answer, Math.min(100, score)); }}>Validate</button>
      {show && (
        <div className="mt-4 rounded-lg bg-slate-50 p-4">
          <p className={`font-black ${correct ? "text-emerald-700" : "text-red-700"}`}>{correct ? "Best action selected" : "Review the best action"}</p>
          <p className="mt-2 font-semibold">Checklist</p>
          <div className="mt-2 flex flex-wrap gap-2">{scenario.checklist.map((item) => <span key={item} className="rounded-md bg-white px-3 py-2 text-sm">{item}</span>)}</div>
          <p className="mt-3"><strong>Model answer:</strong> {scenario.modelAnswer}</p>
        </div>
      )}
    </article>
  );
}
