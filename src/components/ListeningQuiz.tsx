"use client";

import { useState } from "react";
import type { ListeningTask } from "@/lib/types";
import { useSpeech } from "@/hooks/useSpeech";

export function ListeningQuiz({ task, onScore, rate = 0.86 }: { task: ListeningTask; onScore: (score: number) => void; rate?: number }) {
  const [selected, setSelected] = useState("");
  const [answered, setAnswered] = useState(false);
  const { canSpeak, speak } = useSpeech();
  const correct = answered && selected === task.answer;
  return (
    <article className="card p-5">
      <h2 className="text-xl font-black text-academy-navy">Listening task</h2>
      <div className="mt-4 flex gap-2">
        <button className="focus-ring rounded-md bg-academy-navy px-4 py-3 text-sm font-black text-white disabled:opacity-50" disabled={!canSpeak} onClick={() => speak(task.phrase, rate)}>Play</button>
        <button className="focus-ring rounded-md border border-slate-300 px-4 py-3 text-sm font-black disabled:opacity-50" disabled={!canSpeak} onClick={() => speak(task.phrase, rate)}>Repeat</button>
      </div>
      <p className="mt-4 font-semibold">{task.question}</p>
      <div className="mt-3 space-y-2">
        {task.options.map((option) => (
          <label key={option.id} className="flex gap-3 rounded-md border border-slate-200 p-3">
            <input type="radio" name={task.id} checked={selected === option.id} onChange={() => setSelected(option.id)} />
            <span>{option.text}</span>
          </label>
        ))}
      </div>
      <button className="focus-ring mt-4 rounded-md bg-academy-red px-4 py-3 text-sm font-black text-white" onClick={() => { setAnswered(true); onScore(selected === task.answer ? 100 : 0); }}>Check answer</button>
      {answered && (
        <div className={`mt-4 rounded-md p-4 ${correct ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800"}`}>
          <strong>{correct ? "Correct" : "Review the phrase"}</strong>
          <p className="mt-1">{task.explanation}</p>
          <p className="mt-2 font-semibold">Transcript: {task.phrase}</p>
        </div>
      )}
    </article>
  );
}
