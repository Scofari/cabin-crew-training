"use client";

import { useMemo, useState } from "react";
import { ListeningQuiz } from "@/components/ListeningQuiz";
import { announcements } from "@/data/announcements";
import { crewPhrases } from "@/data/crewPhrases";
import { listeningTasks } from "@/data/listening";
import { useProgress } from "@/hooks/useProgress";
import type { ListeningTask } from "@/lib/types";

const expandedListening: ListeningTask[] = [
  ...listeningTasks,
  ...crewPhrases.map((phrase) => ({
    id: `listen-${phrase.id}`,
    phrase: phrase.phrase,
    question: "What type of communication is this?",
    options: [
      { id: "a", text: "Crew or interphone communication" },
      { id: "b", text: "Hotel reception dialogue" },
      { id: "c", text: "Shopping conversation" }
    ],
    answer: "a",
    explanation: phrase.meaning
  })),
  ...announcements.map((announcement) => ({
    id: `listen-${announcement.id}`,
    phrase: announcement.announcement,
    question: "What is the announcement category?",
    options: [
      { id: "a", text: announcement.category },
      { id: "b", text: "restaurant menu" },
      { id: "c", text: "hotel transfer" }
    ],
    answer: "a",
    explanation: announcement.context
  }))
];

const rates = {
  slower: 0.72,
  normal: 0.9,
  difficult: 1.06
};

export default function ListeningPage() {
  const { saveListeningScore } = useProgress();
  const [mode, setMode] = useState<keyof typeof rates>("normal");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(16);
  const tasks = useMemo(() => {
    const lower = query.toLowerCase();
    return expandedListening.filter((task) => !lower || task.phrase.toLowerCase().includes(lower) || task.explanation.toLowerCase().includes(lower));
  }, [query]);
  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-4xl font-black text-academy-navy">Listening</h1>
        <p className="mt-2 text-slate-700">Expanded listening with crew communication and announcement practice. The transcript stays hidden until you answer.</p>
      </section>
      <section className="card grid gap-3 p-4 md:grid-cols-[1fr_220px_auto]">
        <label className="font-bold">Search<input className="focus-ring mt-1 w-full rounded-md border border-slate-300 p-3" value={query} onChange={(event) => { setQuery(event.target.value); setVisible(16); }} placeholder="Search listening phrases..." /></label>
        <label className="font-bold">Speed<select className="focus-ring mt-1 w-full rounded-md border border-slate-300 p-3" value={mode} onChange={(event) => setMode(event.target.value as keyof typeof rates)}><option value="slower">Slower</option><option value="normal">Normal</option><option value="difficult">Difficult</option></select></label>
        <p className="self-end rounded-md bg-slate-50 p-3 text-sm font-bold text-slate-600">Showing {Math.min(visible, tasks.length)} of {tasks.length}</p>
      </section>
      <div className="grid gap-4 lg:grid-cols-2">{tasks.slice(0, visible).map((task) => <ListeningQuiz key={task.id} task={task} rate={rates[mode]} onScore={(score) => saveListeningScore(task.id, score)} />)}</div>
      {visible < tasks.length && <button className="focus-ring w-full rounded-md bg-academy-red px-5 py-4 font-black text-white" onClick={() => setVisible((count) => count + 16)}>Load more listening exercises</button>}
    </div>
  );
}
