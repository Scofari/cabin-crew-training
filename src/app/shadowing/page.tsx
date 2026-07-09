"use client";

import { useState } from "react";
import { crewPhrases } from "@/data/crewPhrases";
import { useSpeech } from "@/hooks/useSpeech";

export default function ShadowingPage() {
  const [index, setIndex] = useState(0);
  const [transcript, setTranscript] = useState("");
  const phrase = crewPhrases[index];
  const { canSpeak, speak, listen } = useSpeech();
  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-4xl font-black text-academy-navy">Shadowing Mode</h1>
        <p className="mt-2 text-slate-700">Listen, repeat, compare, and move through phrase sets.</p>
      </section>
      <section className="card p-5">
        <p className="text-xs font-black uppercase text-academy-red">{phrase.category}</p>
        <h2 className="mt-2 text-2xl font-black text-academy-navy">{phrase.phrase}</h2>
        <p className="mt-2 text-slate-700">{phrase.meaning}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button className="focus-ring rounded-md bg-academy-navy px-4 py-3 font-black text-white disabled:opacity-50" disabled={!canSpeak} onClick={() => speak(phrase.phrase)}>Listen</button>
          <button className="focus-ring rounded-md border border-slate-300 px-4 py-3 font-black disabled:opacity-50" disabled={!canSpeak} onClick={() => listen(phrase.phrase, setTranscript)}>Repeat</button>
          <button className="focus-ring rounded-md border border-slate-300 px-4 py-3 font-black" onClick={() => setIndex((value) => (value + 1) % crewPhrases.length)}>Next</button>
        </div>
        <p className="mt-4 rounded-lg bg-slate-50 p-4 text-sm text-slate-700"><strong>Transcript feedback:</strong> {transcript || "Waiting for your repetition."}</p>
      </section>
    </div>
  );
}

