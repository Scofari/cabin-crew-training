"use client";

import { useState } from "react";
import { readingArticles } from "@/data/readingArticles";

export default function ReadingPage() {
  const [selected, setSelected] = useState(readingArticles[0]);
  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-4xl font-black text-academy-navy">Reading Academy</h1>
        <p className="mt-2 text-slate-700">Short articles with vocabulary, highlights, and summary tasks.</p>
      </section>
      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <div className="space-y-3">{readingArticles.map((article) => <button key={article.id} className={`focus-ring card w-full p-4 text-left ${article.id === selected.id ? "border-academy-red" : ""}`} onClick={() => setSelected(article)}><p className="text-xs font-black uppercase text-academy-red">{article.category}</p><p className="mt-2 font-bold text-academy-navy">{article.title}</p></button>)}</div>
        <article className="card p-5">
          <p className="text-xs font-black uppercase text-academy-red">{selected.category}</p>
          <h2 className="mt-2 text-2xl font-black text-academy-navy">{selected.title}</h2>
          <p className="mt-2 text-slate-700">{selected.summary}</p>
          <p className="mt-4 rounded-lg bg-slate-50 p-4 leading-7 text-slate-700">{selected.article}</p>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <div className="rounded-lg bg-rose-50 p-4"><h3 className="font-black">Vocabulary</h3><p className="mt-2 text-sm">{selected.vocabulary.join(", ")}</p></div>
            <div className="rounded-lg bg-amber-50 p-4"><h3 className="font-black">Highlights</h3><p className="mt-2 text-sm">{selected.highlights.join(" · ")}</p></div>
          </div>
          <div className="mt-4 rounded-lg bg-slate-50 p-4"><p className="font-black">Quiz</p><p className="mt-2">{selected.quizQuestion}</p></div>
          <div className="mt-4 rounded-lg bg-slate-50 p-4"><p className="font-black">Summary exercise</p><p className="mt-2">{selected.summaryTask}</p></div>
        </article>
      </div>
    </div>
  );
}

