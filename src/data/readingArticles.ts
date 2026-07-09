export type ReadingArticle = {
  id: string;
  category: string;
  title: string;
  summary: string;
  article: string;
  vocabulary: string[];
  highlights: string[];
  quizQuestion: string;
  summaryTask: string;
};

export const readingArticles: ReadingArticle[] = [
  {
    id: "read-001",
    category: "Aviation news",
    title: "Why crew communication matters in abnormal situations",
    summary: "Short reading on how clear language supports safety and coordination.",
    article: "In aviation, the quality of communication can affect the speed of a response. During abnormal situations, crew members need concise wording, calm tone, and clear escalation. Human factors training often focuses on situational awareness, assertive follow-up, and closed-loop communication.",
    vocabulary: ["situational awareness", "assertive follow-up", "closed-loop communication"],
    highlights: ["Clear language reduces confusion.", "Teamwork supports safety."],
    quizQuestion: "Which communication style is best in abnormal situations?",
    summaryTask: "Summarize the article in two professional sentences."
  },
  {
    id: "read-002",
    category: "Hospitality articles",
    title: "Service recovery in premium cabins",
    summary: "How to respond when passenger expectations are not met.",
    article: "Premium cabin service is not only about products. It also depends on tone, attentiveness, and service recovery. When a guest is dissatisfied, a professional response acknowledges the concern, offers a practical option, and preserves dignity.",
    vocabulary: ["service recovery", "dignity", "practical option"],
    highlights: ["Empathy first.", "Offer a realistic solution."],
    quizQuestion: "What should a professional response acknowledge first?",
    summaryTask: "Write a short service recovery paragraph."
  }
];

