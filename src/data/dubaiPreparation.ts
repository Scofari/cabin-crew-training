import type { DubaiPreparationWeek } from "@/lib/types";

const weeks = [
  "Aircraft terminology",
  "Safety equipment",
  "Emergency vocabulary",
  "Medical vocabulary",
  "Service communication",
  "Security terminology",
  "Crew communication",
  "Interview preparation",
  "Advanced vocabulary",
  "Listening practice",
  "Mock assessments",
  "Final review"
];

export const dubaiPreparationWeeks: DubaiPreparationWeek[] = weeks.map((title, index) => ({
  week: index + 1,
  title,
  goal: `Build confidence with ${title.toLowerCase()} through daily short practice and weekly review.`,
  dailyTasks: [
    "Review 15 advanced vocabulary items.",
    "Complete one listening or pronunciation exercise.",
    "Write one professional phrase or interview answer.",
    "Review mistakes from the previous day."
  ],
  recommendedSections: index < 4 ? ["Advanced Training", "Flashcards", "Aircraft"] : index < 8 ? ["Phrase Bank", "Listening", "Scenarios"] : ["Advanced Training", "Interview", "Final Exam"],
  reviewCheckpoint: `By the end of week ${index + 1}, explain the key terms from ${title.toLowerCase()} in clear B2/C1 English.`
}));
