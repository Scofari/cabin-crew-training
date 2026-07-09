"use client";

import { useEffect, useState } from "react";

type SpeechRecognitionConstructor = new () => SpeechRecognition;

type SpeechRecognitionEventResult = {
  0: { transcript: string };
};

type SpeechRecognitionEventLike = {
  results: {
    0: SpeechRecognitionEventResult;
  };
};

interface SpeechRecognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

declare global {
  interface Window {
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
    SpeechRecognition?: SpeechRecognitionConstructor;
  }
}

export function useSpeech() {
  const [canSpeak, setCanSpeak] = useState(false);
  const [canRecognize, setCanRecognize] = useState(false);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");

  useEffect(() => {
    setCanSpeak("speechSynthesis" in window);
    setCanRecognize(Boolean(window.SpeechRecognition || window.webkitSpeechRecognition));
  }, []);

  const speak = (text: string, rate = 0.86) => {
    if (!canSpeak) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = rate;
    window.speechSynthesis.speak(utterance);
  };

  const stop = () => {
    if (canSpeak) window.speechSynthesis.cancel();
  };

  const listen = (expected: string, onFeedback?: (feedback: string) => void) => {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) return;
    const recognition = new Recognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    setListening(true);
    recognition.onresult = (event) => {
      const heard = event.results[0][0].transcript.toLowerCase();
      setTranscript(heard);
      const target = expected.toLowerCase();
      const overlap = target.split(/\s+/).filter((word) => heard.includes(word.replace(/[^\w]/g, ""))).length;
      const ratio = overlap / Math.max(1, target.split(/\s+/).length);
      onFeedback?.(ratio > 0.75 ? "Great" : ratio > 0.45 ? "Almost" : "Try again");
    };
    recognition.onend = () => setListening(false);
    recognition.start();
  };

  return { canSpeak, canRecognize, listening, transcript, speak, stop, listen };
}
