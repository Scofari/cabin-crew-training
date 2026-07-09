"use client";

import { useState } from "react";
import type { DayStep } from "@/lib/types";

export function DayInLifeStep({ step, onComplete }: { step: DayStep; onComplete: () => void }) {
  const [choice, setChoice] = useState("");
  const [show, setShow] = useState(false);
  const correct = choice === step.answer;
  return (
    <article className="card p-5">
      <p className="text-xs font-black uppercase text-academy-red">Working day step</p>
      <h2 className="mt-2 text-xl font-black text-academy-navy">{step.title}</h2>
      <p className="mt-3 leading-7 text-slate-700">{step.explanation}</p>
      <p className="mt-4 font-bold">{step.prompt}</p>
      <div className="mt-3 space-y-2">
        {step.options.map((option) => (
          <label key={option.id} className="flex gap-3 rounded-md border border-slate-200 p-3">
            <input type="radio" name={step.id} checked={choice === option.id} onChange={() => setChoice(option.id)} />
            <span>{option.text}</span>
          </label>
        ))}
      </div>
      <button className="focus-ring mt-4 rounded-md bg-academy-red px-4 py-3 text-sm font-black text-white" onClick={() => { setShow(true); if (correct) onComplete(); }}>Validate</button>
      {show && (
        <div className={`mt-4 rounded-md p-4 ${correct ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800"}`}>
          <strong>{correct ? "Professional choice" : "Review the model answer"}</strong>
          <p className="mt-1">{step.modelAnswer}</p>
        </div>
      )}
    </article>
  );
}
