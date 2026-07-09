import type { InterviewQuestion } from "@/lib/types";

const questions = [
  "Tell me about yourself.",
  "Why do you want to become cabin crew?",
  "Why do you want to work for an international airline?",
  "What does excellent customer service mean to you?",
  "Tell me about a time you handled a difficult customer.",
  "Tell me about a time you worked in a team.",
  "How do you handle stress?",
  "How would you deal with a rude passenger?",
  "How would you deal with a passenger who refuses to follow safety rules?",
  "What are your strengths?",
  "What are your weaknesses?",
  "Why should we hire you?"
];

export const interviewQuestions: InterviewQuestion[] = questions.map((question, index) => ({
  id: `iv-${String(index + 1).padStart(2, "0")}`,
  question,
  starGuide: "Use STAR: Situation, Task, Action, Result. Keep the answer clear, positive, and specific.",
  exampleAnswer: "In my previous customer service experience, I listened carefully, stayed calm, and focused on a practical solution. The result was a better experience for the customer and stronger teamwork.",
  checklist: ["Clear structure", "Positive attitude", "Specific example", "Customer focus", "Team mindset", "B2-level English"]
}));
