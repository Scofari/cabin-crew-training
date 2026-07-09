import { flashcards } from "./flashcards";
import type { QuizQuestion, QuizType } from "@/lib/types";

const types: QuizType[] = ["multiple-choice", "true-false", "fill-blank", "match", "select-all", "scenario"];
const distractors = ["A passenger meal option.", "A city airport code.", "A hotel check-in document.", "A shopping receipt."];

export const quizQuestions: QuizQuestion[] = flashcards.slice(0, 50).map((card, index) => {
  const type = types[index % types.length];
  const base = {
    id: `q-${String(index + 1).padStart(3, "0")}`,
    type,
    category: card.category,
    explanation: `${card.term} means: ${card.definition}`,
    hints: [
      `It belongs to ${card.category}.`,
      `Example: ${card.exampleSentence}`,
      `The correct idea is: ${card.definition}`
    ] as [string, string, string]
  };

  if (type === "true-false") {
    return {
      ...base,
      prompt: `True or false: "${card.term}" means "${card.definition}"`,
      options: [{ id: "true", text: "True" }, { id: "false", text: "False" }],
      answer: "true"
    };
  }

  if (type === "fill-blank") {
    return {
      ...base,
      prompt: `Fill in the blank: ${card.exampleSentence.replace(new RegExp(card.term, "i"), "_____")}`,
      options: [],
      answer: card.term
    };
  }

  if (type === "match") {
    return {
      ...base,
      prompt: `Match the term "${card.term}" with the correct definition.`,
      options: [
        { id: "a", text: card.definition },
        { id: "b", text: distractors[index % distractors.length] },
        { id: "c", text: distractors[(index + 1) % distractors.length] }
      ],
      answer: "a"
    };
  }

  if (type === "select-all") {
    return {
      ...base,
      prompt: `Select all statements that describe "${card.term}".`,
      options: [
        { id: "a", text: card.definition },
        { id: "b", text: card.exampleSentence },
        { id: "c", text: "It is official airline procedure text." }
      ],
      answer: ["a", "b"]
    };
  }

  if (type === "scenario") {
    return {
      ...base,
      prompt: `A passenger asks about "${card.term}". What is the best answer?`,
      options: [
        { id: "a", text: `Explain simply: ${card.definition}` },
        { id: "b", text: "Say you cannot answer any question." },
        { id: "c", text: "Use slang and move away." }
      ],
      answer: "a"
    };
  }

  return {
    ...base,
    prompt: `What does "${card.term}" mean?`,
    options: [
      { id: "a", text: card.definition },
      { id: "b", text: distractors[index % distractors.length] },
      { id: "c", text: distractors[(index + 2) % distractors.length] }
    ],
    answer: "a"
  };
});
