import type { PhraseEntry } from "@/lib/types";

const contexts = [
  "departure", "arrival", "turbulence", "security", "medical", "service", "boarding", "delay", "door status", "crew coordination"
];

const bases = [
  "Purser to all crew stations.",
  "Cabin crew, prepare doors for departure and cross-check.",
  "Cabin crew, seats for take-off.",
  "Remain seated until further advised.",
  "Please confirm cabin secure status.",
  "Senior crew member, please contact the flight deck.",
  "All crew, maintain situational awareness.",
  "Report any abnormal indication immediately.",
  "Use discreet communication for this matter.",
  "Please provide a concise situation update."
];

export const crewPhrases: PhraseEntry[] = Array.from({ length: 110 }, (_, index) => {
  const base = bases[index % bases.length];
  const context = contexts[index % contexts.length];
  return {
    id: `crew-phrase-${String(index + 1).padStart(3, "0")}`,
    category: `Crew Communication · ${context}`,
    phrase: index < bases.length ? base : `${base} Context: ${context}.`,
    meaning: "Professional interphone or crew coordination language used to keep communication concise and operationally clear.",
    whenToUse: `Use during ${context} practice when information must be passed calmly, accurately, and without unnecessary detail.`
  };
});
