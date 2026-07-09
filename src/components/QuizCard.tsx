"use client";

import { useMemo, useState } from "react";
import type { QuizQuestion } from "@/lib/types";

function isCorrect(question: QuizQuestion, selected: string | string[]) {
  if (Array.isArray(question.answer)) {
    const chosen = Array.isArray(selected) ? selected : [selected];
    return question.answer.length === chosen.length && question.answer.every((answer) => chosen.includes(answer));
  }
  return String(selected).trim().toLowerCase() === String(question.answer).trim().toLowerCase();
}

export function QuizCard({ question, onScore }: { question: QuizQuestion; onScore: (score: number) => void }) {
  const [selected, setSelected] = useState<string | string[]>("");
  const [answered, setAnswered] = useState(false);
  const [hintLevel, setHintLevel] = useState(0);
  const correct = useMemo(() => answered && isCorrect(question, selected), [answered, question, selected]);

  const toggle = (id: string) => {
    setSelected((current) => {
      const values = Array.isArray(current) ? current : [];
      return values.includes(id) ? values.filter((value) => value !== id) : [...values, id];
    });
  };

  const submit = () => {
    setAnswered(true);
    onScore(isCorrect(question, selected) ? 100 : 0);
  };

  const retry = () => {
    setSelected("");
    setAnswered(false);
    setHintLevel(0);
  };

  return (
    <article className="card p-5">
      <p className="text-xs font-black uppercase text-academy-red">{question.category} · {question.type}</p>
      <h3 className="mt-2 text-lg font-black text-academy-navy">{question.prompt}</h3>
      <div className="mt-4 space-y-2">
        {question.type === "fill-blank" ? (
          <label className="block">
            <span className="text-sm font-bold">Your answer</span>
            <input className="focus-ring mt-2 w-full rounded-md border border-slate-300 px-3 py-3" value={String(selected)} onChange={(event) => setSelected(event.target.value)} />
          </label>
        ) : question.type === "select-all" ? (
          question.options.map((option) => (
            <label key={option.id} className="flex gap-3 rounded-md border border-slate-200 bg-white p-3">
              <input type="checkbox" checked={Array.isArray(selected) && selected.includes(option.id)} onChange={() => toggle(option.id)} />
              <span>{option.text}</span>
            </label>
          ))
        ) : (
          question.options.map((option) => (
            <label key={option.id} className="flex gap-3 rounded-md border border-slate-200 bg-white p-3">
              <input type="radio" name={question.id} checked={selected === option.id} onChange={() => setSelected(option.id)} />
              <span>{option.text}</span>
            </label>
          ))
        )}
      </div>
      {hintLevel > 0 && <p className="mt-3 rounded-md bg-amber-50 p-3 text-sm text-amber-950">{question.hints[hintLevel - 1]}</p>}
      {answered && (
        <div className={`mt-4 rounded-md p-4 ${correct ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800"}`}>
          <strong>{correct ? "Correct" : "Try again"}</strong>
          <p className="mt-1">{question.explanation}</p>
        </div>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        <button className="focus-ring rounded-md bg-academy-red px-4 py-3 text-sm font-black text-white" onClick={submit}>Check</button>
        <button className="focus-ring rounded-md border border-slate-300 px-4 py-3 text-sm font-black" onClick={() => setHintLevel((level) => Math.min(3, level + 1))}>Hint {hintLevel}/3</button>
        <button className="focus-ring rounded-md border border-slate-300 px-4 py-3 text-sm font-black" onClick={retry}>Retry</button>
      </div>
    </article>
  );
}
