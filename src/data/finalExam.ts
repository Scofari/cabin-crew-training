import { quizQuestions } from "./quizzes";

export const finalExamQuestions = quizQuestions.slice(0, 30).map((question, index) => ({
  ...question,
  id: `exam-${String(index + 1).padStart(2, "0")}`
}));
