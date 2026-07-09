"use client";

import type { AircraftZone } from "@/lib/types";
import { QuizCard } from "./QuizCard";

export function AircraftZonePanel({ zone }: { zone: AircraftZone }) {
  return (
    <section className="card p-5">
      <p className="text-xs font-black uppercase text-academy-red">Aircraft zone</p>
      <h2 className="mt-2 text-2xl font-black text-academy-navy">{zone.label}</h2>
      <p className="mt-3 leading-7 text-slate-700">{zone.definition}</p>
      <p className="mt-3 rounded-lg bg-slate-50 p-4 text-slate-700">{zone.exampleSentence}</p>
      <div className="mt-4 flex flex-wrap gap-2">{zone.vocabulary.map((word) => <span key={word} className="rounded-md bg-rose-50 px-3 py-2 text-sm font-bold text-academy-red">{word}</span>)}</div>
      <div className="mt-5"><QuizCard question={zone.miniQuiz} onScore={() => undefined} /></div>
    </section>
  );
}
