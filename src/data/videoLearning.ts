export type VideoLesson = {
  id: string;
  title: string;
  category: "Cabin Crew Training" | "Aviation English" | "Customer Service" | "Interview Preparation" | "Safety Training" | "Hospitality Training";
  youtubeUrl?: string;
  summary: string;
  vocabulary: string[];
  keyPhrases: string[];
  quizPrompt: string;
  speakingTask: string;
  notes: string[];
};

export const videoLessons: VideoLesson[] = [
  {
    id: "video-crew-01",
    title: "Crew Resource Management Basics",
    category: "Cabin Crew Training",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    summary: "A watch-and-learn session on communication, coordination, and clear responsibility.",
    vocabulary: ["crew coordination", "cross-check", "situational awareness"],
    keyPhrases: ["Read back the instruction.", "Confirm the cabin secure status."],
    quizPrompt: "What is the purpose of closed-loop communication?",
    speakingTask: "Describe one situation where clear crew communication prevents an error.",
    notes: ["Keep your answer concise.", "Focus on safety and teamwork."]
  },
  {
    id: "video-service-01",
    title: "Premium Cabin Service Standards",
    category: "Hospitality Training",
    youtubeUrl: "https://www.youtube.com/watch?v=J---aiyznGQ",
    summary: "Learn how high-end hospitality changes tone, pacing, and phrasing.",
    vocabulary: ["anticipatory service", "service recovery", "guest experience"],
    keyPhrases: ["May I assist you with that?", "Let me find the best option for you."],
    quizPrompt: "What makes premium service feel professional?",
    speakingTask: "Explain how you would recover a missed special meal politely.",
    notes: ["Sound warm but efficient.", "Avoid overexplaining."]
  }
];

