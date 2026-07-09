"use client";

import { useState } from "react";
import { NativePhraseCard } from "@/components/NativePhraseCard";
import { PhraseBankCard } from "@/components/PhraseBankCard";
import { nativePhraseBank } from "@/data/nativePhraseBank";
import { phraseBank } from "@/data/phraseBank";
import { useProgress } from "@/hooks/useProgress";

export default function PhraseBankPage() {
  const [category, setCategory] = useState("All");
  const [mode, setMode] = useState<"starter" | "professional">("starter");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(24);
  const { savePhraseAttempt } = useProgress();
  const categories = ["All", ...Array.from(new Set((mode === "starter" ? phraseBank : nativePhraseBank).map((phrase) => phrase.category)))];
  const starterItems = phraseBank.filter((phrase) => (category === "All" || phrase.category === category) && (!query || `${phrase.phrase} ${phrase.meaning}`.toLowerCase().includes(query.toLowerCase())));
  const professionalItems = nativePhraseBank.filter((phrase) => (category === "All" || phrase.category === category) && (!query || `${phrase.basic} ${phrase.professional} ${phrase.meaning}`.toLowerCase().includes(query.toLowerCase())));
  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-4xl font-black text-academy-navy">Cabin Crew English Phrase Bank</h1>
        <p className="mt-2 text-slate-700">Practice starter phrases or switch to the 500-item professional phrase transformation bank.</p>
      </section>
      <section className="card grid gap-3 p-4 md:grid-cols-[180px_1fr_220px_auto]">
        <label className="font-bold">Mode<select className="focus-ring mt-1 w-full rounded-md border border-slate-300 p-3" value={mode} onChange={(event) => { setMode(event.target.value as "starter" | "professional"); setCategory("All"); setVisible(24); }}><option value="starter">Starter</option><option value="professional">Professional</option></select></label>
        <label className="font-bold">Search<input className="focus-ring mt-1 w-full rounded-md border border-slate-300 p-3" value={query} onChange={(event) => { setQuery(event.target.value); setVisible(24); }} placeholder="Search phrase bank..." /></label>
        <label className="font-bold">Category<select className="focus-ring mt-1 w-full rounded-md border border-slate-300 p-3" value={category} onChange={(event) => { setCategory(event.target.value); setVisible(24); }}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
        <p className="self-end rounded-md bg-slate-50 p-3 text-sm font-bold text-slate-600">Showing {Math.min(visible, mode === "starter" ? starterItems.length : professionalItems.length)}</p>
      </section>
      {mode === "starter" ? (
        <div className="grid gap-4 lg:grid-cols-2">{starterItems.slice(0, visible).map((phrase) => <PhraseBankCard key={phrase.id} phrase={phrase} onFeedback={(feedback) => savePhraseAttempt(phrase.id, feedback)} />)}</div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">{professionalItems.slice(0, visible).map((phrase) => <NativePhraseCard key={phrase.id} phrase={phrase} />)}</div>
      )}
      {visible < (mode === "starter" ? starterItems.length : professionalItems.length) && <button className="focus-ring w-full rounded-md bg-academy-red px-5 py-4 font-black text-white" onClick={() => setVisible((count) => count + 24)}>Load more phrases</button>}
    </div>
  );
}
