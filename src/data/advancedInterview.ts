import type { AdvancedInterviewQuestion } from "@/lib/types";

const interviewTopics = [
  "Tell me about a time you handled pressure without losing professionalism.",
  "Describe a situation where you adapted to a different culture.",
  "Tell me about a time you recovered a poor customer experience.",
  "How would you handle a passenger who refuses a safety instruction?",
  "Describe a mistake you made and what you learned.",
  "Tell me about a time you supported a team member.",
  "How do you maintain standards during a long and tiring day?",
  "Describe a difficult conversation with a customer.",
  "Why are you suitable for an international cabin crew role?",
  "How do you balance service excellence with safety compliance?"
];

export const advancedInterviewQuestions: AdvancedInterviewQuestion[] = Array.from({ length: 50 }, (_, index) => {
  const question = interviewTopics[index % interviewTopics.length];
  return {
    id: `advanced-interview-${String(index + 1).padStart(2, "0")}`,
    category: ["service", "safety", "teamwork", "culture", "pressure"][index % 5],
    question,
    starGuidance: "Structure the answer with Situation, Task, Action, and Result. Add one sentence about what you learned.",
    weakAnswer: "I would try my best and stay nice to the passenger.",
    goodAnswer: "I listened calmly, clarified the concern, followed the relevant instruction, and informed a senior colleague when the situation required support.",
    excellentAnswer: "I balanced empathy with safety and compliance, used clear professional language, escalated at the right point, and reflected afterward on how to improve my communication.",
    commonMistakes: ["Speaking too generally", "Forgetting the result", "Sounding defensive", "Ignoring safety or teamwork"],
    vocabularyBooster: ["compliance", "de-escalation", "accountability", "cultural sensitivity", "service recovery"]
  };
});
