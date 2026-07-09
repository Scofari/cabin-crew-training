"use client";

import { useState } from "react";
import { useProgress } from "@/hooks/useProgress";
import { videoLessons } from "@/data/videoLearning";

export default function VideoLearningPage() {
  const [selected, setSelected] = useState(videoLessons[0]);
  const { markVideoComplete, recordSpeakingSession } = useProgress();
  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-4xl font-black text-academy-navy">Video Learning Center</h1>
        <p className="mt-2 text-slate-700">Watch, learn, speak, and mark complete. You can swap in any YouTube video URL later.</p>
      </section>
      <section className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <div className="space-y-3">
          {videoLessons.map((lesson) => (
            <button key={lesson.id} className={`focus-ring card w-full p-4 text-left ${selected.id === lesson.id ? "border-academy-red" : ""}`} onClick={() => setSelected(lesson)}>
              <p className="text-xs font-black uppercase text-academy-red">{lesson.category}</p>
              <p className="mt-2 font-bold text-academy-navy">{lesson.title}</p>
            </button>
          ))}
        </div>
        <article className="card p-5">
          <p className="text-xs font-black uppercase text-academy-red">{selected.category}</p>
          <h2 className="mt-2 text-2xl font-black text-academy-navy">{selected.title}</h2>
          <p className="mt-2 text-slate-700">{selected.summary}</p>
          {selected.youtubeUrl && <iframe className="mt-4 aspect-video w-full rounded-lg" src={selected.youtubeUrl.replace("watch?v=", "embed/")} title={selected.title} allowFullScreen />}
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-lg bg-slate-50 p-4">
              <h3 className="font-black">Vocabulary</h3>
              <p className="mt-2 text-sm text-slate-700">{selected.vocabulary.join(", ")}</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-4">
              <h3 className="font-black">Key phrases</h3>
              <p className="mt-2 text-sm text-slate-700">{selected.keyPhrases.join(" · ")}</p>
            </div>
          </div>
          <div className="mt-4 rounded-lg bg-rose-50 p-4">
            <p className="font-black">Quiz</p>
            <p className="mt-2 text-slate-700">{selected.quizPrompt}</p>
          </div>
          <div className="mt-4 rounded-lg bg-amber-50 p-4">
            <p className="font-black">Speaking task</p>
            <p className="mt-2 text-slate-700">{selected.speakingTask}</p>
          </div>
          <div className="mt-4 space-y-2 text-sm text-slate-700">{selected.notes.map((note) => <p key={note}>• {note}</p>)}</div>
          <div className="mt-5 flex flex-wrap gap-3">
            <button className="focus-ring rounded-md bg-academy-red px-4 py-3 font-black text-white" onClick={() => markVideoComplete(selected.id)}>
              Mark complete
            </button>
            <button className="focus-ring rounded-md border border-slate-300 px-4 py-3 font-black" onClick={() => recordSpeakingSession()}>
              Mark speaking practice
            </button>
          </div>
        </article>
      </section>
    </div>
  );
}
