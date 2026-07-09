import { advancedVocabulary } from "./advancedVocabulary";
import type { AdvancedVocabularyCard } from "@/lib/types";

const contexts = [
  {
    suffix: "in a pre-flight briefing",
    b2: "Use this when discussing the term during a simple briefing.",
    c1: "Use this in a professional briefing to show precise understanding and context."
  },
  {
    suffix: "during passenger communication",
    b2: "Use this when speaking to a passenger in a clear way.",
    c1: "Use this to manage tone, clarity, and escalation with polished language."
  },
  {
    suffix: "in crew coordination",
    b2: "Use this with other crew members to share information.",
    c1: "Use this to demonstrate teamwork, readback, and closed-loop communication."
  },
  {
    suffix: "in a training scenario",
    b2: "Use this when practising in class or in role-play.",
    c1: "Use this to explain, analyze, and justify actions in a training environment."
  },
  {
    suffix: "during a service recovery moment",
    b2: "Use this when something goes wrong with service.",
    c1: "Use this to preserve dignity, acknowledge the issue, and offer a solution."
  },
  {
    suffix: "in a medical report",
    b2: "Use this when describing symptoms simply and clearly.",
    c1: "Use this when giving a concise, accurate update to senior crew or medical support."
  },
  {
    suffix: "in an emergency command",
    b2: "Use this when urgent, short language is required.",
    c1: "Use this when communicating a high-priority instruction with authority and clarity."
  }
] as const;

export const advancedVocabularyV2: AdvancedVocabularyCard[] = [
  ...advancedVocabulary,
  ...advancedVocabulary.flatMap((card, index) =>
    contexts.map((context, variantIndex) => ({
      ...card,
      id: `${card.id}-v2-${variantIndex + 1}`,
      term: `${card.term} ${context.suffix}`,
      definition: `${card.definition} This version is framed for ${context.suffix}.`,
      pronunciation: card.pronunciation,
      exampleSentence: `${card.exampleSentence} ${context.suffix}.`,
      b2Explanation: context.b2,
      c1Explanation: context.c1,
      synonym: card.synonym,
      opposite: card.opposite,
      difficulty: index % 2 === 0 && variantIndex % 2 === 0 ? "hard" : card.difficulty
    }))
  )
];

