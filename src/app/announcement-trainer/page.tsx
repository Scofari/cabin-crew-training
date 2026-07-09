"use client";

import { useMemo, useState } from "react";
import { announcements } from "@/data/announcements";
import { useSpeech } from "@/hooks/useSpeech";

export default function AnnouncementTrainerPage() {
  const [category, setCategory] = useState("boarding");
  const [guess, setGuess] = useState("");
  const [selected, setSelected] = useState(0);
  const { canSpeak, speak } = useSpeech();
  const items = useMemo(() => announcements.filter((item) => item.category === category), [category]);
  const current = items[selected % items.length];
  const missing = current.announcement.split(" ");
  const testWord = missing[Math.min(3, missing.length - 1)];
  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-4xl font-black text-academy-navy">Announcement Trainer</h1>
        <p className="mt-2 text-slate-700">Listen, repeat, fill missing words, and build announcement blocks.</p>
      </section>
      <section className="card p-5">
        <label className="block font-bold">Category<select className="focus-ring mt-1 w-full rounded-md border border-slate-300 p-3" value={category} onChange={(e) => { setCategory(e.target.value); setSelected(0); }}>{Array.from(new Set(announcements.map((a) => a.category))).map((item) => <option key={item}>{item}</option>)}</select></label>
        <div className="mt-4 flex flex-wrap gap-3">
          <button className="focus-ring rounded-md bg-academy-navy px-4 py-3 font-black text-white disabled:opacity-50" disabled={!canSpeak} onClick={() => speak(current.announcement)}>Listen</button>
          <button className="focus-ring rounded-md border border-slate-300 px-4 py-3 font-black" onClick={() => setSelected((value) => (value + 1) % items.length)}>Next announcement</button>
        </div>
        <p className="mt-4 rounded-lg bg-slate-50 p-4 text-slate-700">{current.announcement.replace(testWord, "_____")}</p>
        <label className="mt-4 block font-bold">Fill the missing word<input className="focus-ring mt-1 w-full rounded-md border border-slate-300 p-3" value={guess} onChange={(e) => setGuess(e.target.value)} /></label>
        <p className={`mt-3 font-black ${guess.trim().toLowerCase() === testWord.toLowerCase() ? "text-emerald-700" : "text-slate-600"}`}>{guess.trim().toLowerCase() === testWord.toLowerCase() ? "Correct" : "Try again"}</p>
      </section>
    </div>
  );
}

