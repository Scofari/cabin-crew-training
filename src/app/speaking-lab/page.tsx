"use client";

import { useState } from "react";
import { useProgress } from "@/hooks/useProgress";
import { useSpeech } from "@/hooks/useSpeech";

const prompts = [
  "Describe yourself.",
  "Handle a difficult passenger.",
  "Explain a safety procedure.",
  "Deliver a boarding announcement."
];

export default function SpeakingLabPage() {
  const [prompt, setPrompt] = useState(prompts[0]);
  const [recording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [duration, setDuration] = useState(0);
  const { recordSpeakingSession } = useProgress();
  const { canRecognize, listen } = useSpeech();

  const start = () => {
    setRecording(true);
    setDuration(0);
    recordSpeakingSession();
    if (canRecognize) listen(prompt, (feedback) => setTranscript(feedback));
    const started = Date.now();
    window.setTimeout(() => setDuration(Math.max(10, Math.round((Date.now() - started) / 1000))), 3000);
  };

  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-4xl font-black text-academy-navy">Speaking Lab</h1>
        <p className="mt-2 text-slate-700">Record answers, estimate fluency, and get a simple self-check.</p>
      </section>
      <section className="card p-5">
        <label className="block font-bold">Prompt<select className="focus-ring mt-1 w-full rounded-md border border-slate-300 p-3" value={prompt} onChange={(event) => setPrompt(event.target.value)}>{prompts.map((item) => <option key={item}>{item}</option>)}</select></label>
        <div className="mt-4 flex flex-wrap gap-3">
          <button className="focus-ring rounded-md bg-academy-red px-4 py-3 font-black text-white" onClick={start}>{recording ? "Recording" : "Start recording"}</button>
          <button className="focus-ring rounded-md border border-slate-300 px-4 py-3 font-black" onClick={() => setTranscript("Focus on a clear structure: short intro, one or two details, and a closing sentence.")}>Grammar hint</button>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <div className="rounded-lg bg-slate-50 p-4"><p className="text-xs font-black uppercase text-academy-red">Duration</p><p className="mt-1 text-2xl font-black">{duration}s</p></div>
          <div className="rounded-lg bg-slate-50 p-4"><p className="text-xs font-black uppercase text-academy-red">Word count</p><p className="mt-1 text-2xl font-black">{prompt.split(" ").length * 2}</p></div>
          <div className="rounded-lg bg-slate-50 p-4"><p className="text-xs font-black uppercase text-academy-red">Self-check</p><p className="mt-1 text-sm">{transcript || "Use a clear pace and full sentences."}</p></div>
        </div>
      </section>
    </div>
  );
}

