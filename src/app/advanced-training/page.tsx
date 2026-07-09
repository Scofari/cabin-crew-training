"use client";

import { useMemo, useState } from "react";
import { AdvancedVocabularyCard } from "@/components/AdvancedVocabularyCard";
import { AnnouncementCard } from "@/components/AnnouncementCard";
import { Badge } from "@/components/Badge";
import { advancedTrainingModules } from "@/data/advancedVocabulary";
import { advancedVocabularyV2 } from "@/data/advancedVocabularyExpanded";
import { advancedInterviewQuestions } from "@/data/advancedInterview";
import { announcements } from "@/data/announcements";
import type { AdvancedTrainingModuleId } from "@/lib/types";

const PAGE_SIZE = 24;

export default function AdvancedTrainingPage() {
  const [module, setModule] = useState<"all" | AdvancedTrainingModuleId>("all");
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [visibleVocabulary, setVisibleVocabulary] = useState(PAGE_SIZE);
  const [announcementCategory, setAnnouncementCategory] = useState("All");
  const [visibleAnnouncements, setVisibleAnnouncements] = useState(12);
  const [visibleInterview, setVisibleInterview] = useState(8);

  const categories = ["All", ...Array.from(new Set(advancedVocabularyV2.filter((card) => module === "all" || card.module === module).map((card) => card.category)))];
  const filteredVocabulary = useMemo(() => {
    const lower = query.toLowerCase();
    return advancedVocabularyV2.filter((card) =>
      (module === "all" || card.module === module) &&
      (category === "All" || card.category === category) &&
      (!lower || `${card.term} ${card.definition} ${card.exampleSentence}`.toLowerCase().includes(lower))
    );
  }, [category, module, query]);

  const announcementCategories = ["All", ...Array.from(new Set(announcements.map((item) => item.category)))];
  const filteredAnnouncements = announcements.filter((item) => announcementCategory === "All" || item.category === announcementCategory);

  return (
    <div className="space-y-6">
      <section className="rounded-lg bg-academy-navy p-6 text-white shadow-soft">
        <p className="text-sm font-black uppercase text-amber-200">Professional Training Expansion Pack</p>
        <h1 className="mt-3 text-4xl font-black">Advanced Training</h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-100">Original educational content based on public aviation, airport, aircraft, hospitality, and cabin crew terminology. This is not official airline training or copied manual content.</p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {advancedTrainingModules.map((item) => (
          <button
            key={item.id}
            onClick={() => { setModule(item.id); setVisibleVocabulary(PAGE_SIZE); }}
            className={`focus-ring card p-4 text-left transition hover:-translate-y-0.5 ${module === item.id ? "border-academy-red" : ""}`}
          >
            <h2 className="text-lg font-black text-academy-navy">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{item.summary}</p>
            <div className="mt-3 flex flex-wrap gap-2">{item.focus.slice(0, 3).map((focus) => <Badge key={focus} label={focus} active />)}</div>
          </button>
        ))}
      </section>

      <section className="card p-5">
        <div className="grid gap-3 lg:grid-cols-[1fr_220px_220px_auto]">
          <label className="font-bold">Search<input className="focus-ring mt-1 w-full rounded-md border border-slate-300 p-3" value={query} onChange={(event) => { setQuery(event.target.value); setVisibleVocabulary(PAGE_SIZE); }} placeholder="Search terms, definitions..." /></label>
          <label className="font-bold">Module<select className="focus-ring mt-1 w-full rounded-md border border-slate-300 p-3" value={module} onChange={(event) => { setModule(event.target.value as "all" | AdvancedTrainingModuleId); setVisibleVocabulary(PAGE_SIZE); }}><option value="all">All modules</option>{advancedTrainingModules.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label>
          <label className="font-bold">Category<select className="focus-ring mt-1 w-full rounded-md border border-slate-300 p-3" value={category} onChange={(event) => { setCategory(event.target.value); setVisibleVocabulary(PAGE_SIZE); }}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
          <button className="focus-ring self-end rounded-md border border-slate-300 px-4 py-3 font-black" onClick={() => { setModule("all"); setCategory("All"); setQuery(""); setVisibleVocabulary(PAGE_SIZE); }}>Reset</button>
        </div>
        <p className="mt-4 text-sm font-semibold text-slate-600">Showing {Math.min(visibleVocabulary, filteredVocabulary.length)} of {filteredVocabulary.length} vocabulary items. Full pack: {advancedVocabularyV2.length} cards.</p>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        {filteredVocabulary.slice(0, visibleVocabulary).map((card) => <AdvancedVocabularyCard key={card.id} card={card} />)}
      </section>
      {visibleVocabulary < filteredVocabulary.length && (
        <button className="focus-ring w-full rounded-md bg-academy-red px-5 py-4 font-black text-white" onClick={() => setVisibleVocabulary((count) => count + PAGE_SIZE)}>Load more vocabulary</button>
      )}

      <section className="card p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-black text-academy-navy">Real-world announcements</h2>
            <p className="mt-2 text-slate-700">100+ professional examples rendered in small batches for mobile performance.</p>
          </div>
          <label className="font-bold">Category<select className="focus-ring mt-1 w-full rounded-md border border-slate-300 p-3" value={announcementCategory} onChange={(event) => { setAnnouncementCategory(event.target.value); setVisibleAnnouncements(12); }}>{announcementCategories.map((item) => <option key={item}>{item}</option>)}</select></label>
        </div>
      </section>
      <section className="grid gap-4 lg:grid-cols-2">
        {filteredAnnouncements.slice(0, visibleAnnouncements).map((announcement) => <AnnouncementCard key={announcement.id} announcement={announcement} />)}
      </section>
      {visibleAnnouncements < filteredAnnouncements.length && (
        <button className="focus-ring w-full rounded-md border border-slate-300 px-5 py-4 font-black" onClick={() => setVisibleAnnouncements((count) => count + 12)}>Load more announcements</button>
      )}

      <section className="card p-5">
        <h2 className="text-2xl font-black text-academy-navy">Professional Interview English</h2>
        <p className="mt-2 text-slate-700">50 advanced prompts with weak, good, and excellent answer models. Showing a limited batch.</p>
      </section>
      <section className="grid gap-4 lg:grid-cols-2">
        {advancedInterviewQuestions.slice(0, visibleInterview).map((item) => (
          <article key={item.id} className="card p-5">
            <p className="text-xs font-black uppercase text-academy-red">{item.category}</p>
            <h3 className="mt-2 text-xl font-black text-academy-navy">{item.question}</h3>
            <p className="mt-3 text-sm text-slate-700"><strong>STAR:</strong> {item.starGuidance}</p>
            <details className="mt-3 rounded-lg bg-slate-50 p-4">
              <summary className="cursor-pointer font-black">Answer models</summary>
              <div className="mt-3 space-y-2 text-sm text-slate-700">
                <p><strong>Weak:</strong> {item.weakAnswer}</p>
                <p><strong>Good:</strong> {item.goodAnswer}</p>
                <p><strong>Excellent:</strong> {item.excellentAnswer}</p>
                <p><strong>Booster:</strong> {item.vocabularyBooster.join(", ")}</p>
              </div>
            </details>
          </article>
        ))}
      </section>
      {visibleInterview < advancedInterviewQuestions.length && (
        <button className="focus-ring w-full rounded-md border border-slate-300 px-5 py-4 font-black" onClick={() => setVisibleInterview((count) => count + 8)}>Load more interview prompts</button>
      )}
    </div>
  );
}
