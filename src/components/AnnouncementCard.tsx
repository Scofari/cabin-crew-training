"use client";

import { useState } from "react";
import type { AnnouncementExample } from "@/lib/types";
import { useSpeech } from "@/hooks/useSpeech";

export function AnnouncementCard({ announcement }: { announcement: AnnouncementExample }) {
  const [open, setOpen] = useState(false);
  const { canSpeak, speak } = useSpeech();
  return (
    <article className="card p-4">
      <p className="text-xs font-black uppercase text-academy-red">{announcement.category}</p>
      <h3 className="mt-2 text-lg font-black text-academy-navy">{announcement.title}</h3>
      <p className="mt-2 text-sm text-slate-600">{announcement.context}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button className="focus-ring rounded-md bg-academy-navy px-3 py-2 text-sm font-bold text-white disabled:opacity-50" disabled={!canSpeak} onClick={() => speak(announcement.announcement)}>Listen</button>
        <button className="focus-ring rounded-md border border-slate-300 px-3 py-2 text-sm font-bold" onClick={() => setOpen((value) => !value)}>{open ? "Hide" : "Transcript"}</button>
      </div>
      {open && (
        <div className="mt-3 rounded-lg bg-slate-50 p-4 text-sm text-slate-700">
          <p>{announcement.announcement}</p>
          <div className="mt-3 flex flex-wrap gap-2">{announcement.keyVocabulary.map((word) => <span key={word} className="rounded-md bg-white px-2 py-1 font-bold">{word}</span>)}</div>
        </div>
      )}
    </article>
  );
}
