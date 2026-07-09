"use client";

import { useState } from "react";
import { useSpeech } from "@/hooks/useSpeech";

export function PronunciationPractice({ text, onFeedback }: { text: string; onFeedback?: (feedback: string) => void }) {
  const [feedback, setFeedback] = useState("");
  const { canSpeak, canRecognize, listening, speak, listen, transcript } = useSpeech();
  const saveFeedback = (value: string) => {
    setFeedback(value);
    onFeedback?.(value);
  };
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button className="focus-ring rounded-md bg-academy-navy px-3 py-2 text-sm font-bold text-white disabled:opacity-50" disabled={!canSpeak} onClick={() => speak(text)}>
        Listen
      </button>
      <button className="focus-ring rounded-md border border-slate-300 px-3 py-2 text-sm font-bold disabled:opacity-50" disabled={!canRecognize || listening} onClick={() => listen(text, saveFeedback)}>
        {listening ? "Listening..." : "Repeat"}
      </button>
      {!canRecognize && <span className="text-xs text-slate-500">Speech recognition unavailable</span>}
      {feedback && <span className="rounded-md bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-700">{feedback}</span>}
      {transcript && <span className="text-xs text-slate-500">Heard: {transcript}</span>}
    </div>
  );
}
