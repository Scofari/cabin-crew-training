"use client";

import { useMemo, useState } from "react";
import { Flashcard } from "@/components/Flashcard";
import { flashcards } from "@/data/flashcards";
import { useSpacedRepetition } from "@/hooks/useSpacedRepetition";

export default function FlashcardsPage() {
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [dueOnly, setDueOnly] = useState(false);
  const { reviewCard, isDue, progress } = useSpacedRepetition();
  const categories = ["All", ...Array.from(new Set(flashcards.map((card) => card.category)))];
  const cards = useMemo(() => flashcards.filter((card) =>
    (category === "All" || card.category === category) &&
    (difficulty === "All" || card.difficulty === difficulty) &&
    (!dueOnly || isDue(card.id))
  ), [category, difficulty, dueOnly, isDue]);

  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-4xl font-black text-academy-navy">Flashcards</h1>
        <p className="mt-2 text-slate-700">Advanced B2/C1 aviation, medical, safety, service recovery, and training-room vocabulary with spaced repetition.</p>
        <p className="mt-2 text-sm text-slate-500">{Object.keys(progress.flashcards).length} reviewed locally</p>
      </section>
      <section className="card grid gap-3 p-4 md:grid-cols-3">
        <label className="font-bold">Category<select className="focus-ring mt-1 w-full rounded-md border border-slate-300 p-3" value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label className="font-bold">Difficulty<select className="focus-ring mt-1 w-full rounded-md border border-slate-300 p-3" value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>{["All", "easy", "medium", "hard"].map((item) => <option key={item}>{item}</option>)}</select></label>
        <label className="flex items-center gap-3 rounded-md bg-slate-50 p-3 font-bold"><input type="checkbox" checked={dueOnly} onChange={(event) => setDueOnly(event.target.checked)} /> Due for review</label>
      </section>
      <div className="grid gap-4 lg:grid-cols-2">{cards.map((card) => <Flashcard key={card.id} card={card} onReview={(rating) => reviewCard(card.id, rating)} />)}</div>
    </div>
  );
}
