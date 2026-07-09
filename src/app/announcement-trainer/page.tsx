"use client";

import { useMemo, useState } from "react";
import { announcements } from "@/data/announcements";
import { useSpeech } from "@/hooks/useSpeech";

export default function AnnouncementTrainerPage() {
  const categories = Array.from(new Set(announcements.map((announcement) => announcement.category)));
  const [category, setCategory] = useState(categories[0] ?? "boarding");
  const [guess, setGuess] = useState("");
  const [selected, setSelected] = useState(0);
  const { canSpeak, speak } = useSpeech();
  const items = useMemo(() => announcements.filter((item) => item.category === category), [category]);
  const current = items[selected % items.length];
  const words = current.announcement.split(" ");
  const testWord = words[Math.min(3, words.length - 1)] ?? "";
  const prompt = current.announcement.replace(testWord, "_____");

  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-4xl font-black text-academy-navy">Announcement Trainer</h1>
        <p className="mt-2 text-slate-700">Listen, repeat, fill missing words, and compare the model wording with your own version.</p>
      </section>
      <section className="card p-5">
        <label className="block font-bold">
          Category
          <select
            className="focus-ring mt-1 w-full rounded-md border border-slate-300 p-3"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setSelected(0);
              setGuess("");
            }}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-xs font-black uppercase text-academy-red">Model announcement</p>
            <p className="mt-2 text-slate-800">{current.announcement}</p>
            <p className="mt-3 text-sm text-slate-600">{current.context}</p>
          </div>
          <div className="rounded-lg bg-amber-50 p-4">
            <p className="text-xs font-black uppercase text-academy-red">Your version</p>
            <textarea
              className="focus-ring mt-2 min-h-32 w-full rounded-md border border-slate-300 p-3"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              placeholder="Rewrite the announcement in your own professional English."
            />
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <button className="focus-ring rounded-md bg-academy-navy px-4 py-3 font-black text-white disabled:opacity-50" disabled={!canSpeak} onClick={() => speak(current.announcement)}>
            Listen
          </button>
          <button className="focus-ring rounded-md border border-slate-300 px-4 py-3 font-black" onClick={() => setSelected((value) => (value + 1) % items.length)}>
            Next announcement
          </button>
          <button className="focus-ring rounded-md border border-slate-300 px-4 py-3 font-black" onClick={() => setGuess(current.announcement)}>
            Show model answer
          </button>
        </div>
        <p className="mt-4 rounded-lg bg-slate-50 p-4 text-slate-700">{prompt}</p>
        <label className="mt-4 block font-bold">
          Fill the missing word
          <input className="focus-ring mt-1 w-full rounded-md border border-slate-300 p-3" value={guess} onChange={(e) => setGuess(e.target.value)} />
        </label>
        <p className={`mt-3 font-black ${guess.trim().toLowerCase().includes(testWord.toLowerCase()) ? "text-emerald-700" : "text-slate-600"}`}>
          {guess.trim().toLowerCase().includes(testWord.toLowerCase()) ? "Correct" : "Try again"}
        </p>
      </section>
    </div>
  );
}
