import type { DubaiPreparationWeek } from "@/lib/types";

const weeks = [
  {
    title: "Aircraft and cabin terminology",
    goal: "Build confidence with aircraft parts, cabin zones, and service positions.",
    vocabularyTarget: "40 words",
    listeningTarget: "3 tasks",
    speakingTarget: "2 prompts",
    testTarget: "1 quiz"
  },
  {
    title: "Safety equipment",
    goal: "Learn equipment vocabulary and how to talk about serviceability and checks.",
    vocabularyTarget: "40 words",
    listeningTarget: "3 tasks",
    speakingTarget: "2 prompts",
    testTarget: "1 quiz"
  },
  {
    title: "Emergency vocabulary",
    goal: "Practice evacuation, fire, smoke, decompression, and command language.",
    vocabularyTarget: "45 words",
    listeningTarget: "4 tasks",
    speakingTarget: "2 prompts",
    testTarget: "1 scenario test"
  },
  {
    title: "First Aid vocabulary",
    goal: "Use clear language for symptoms, medical questions, and passenger assessment.",
    vocabularyTarget: "45 words",
    listeningTarget: "4 tasks",
    speakingTarget: "3 prompts",
    testTarget: "1 medical quiz"
  },
  {
    title: "Service and hospitality",
    goal: "Strengthen premium service, empathy, and service recovery phrases.",
    vocabularyTarget: "50 words",
    listeningTarget: "3 tasks",
    speakingTarget: "3 prompts",
    testTarget: "1 role-play"
  },
  {
    title: "Security and dangerous goods",
    goal: "Learn security vocabulary and how to report concerns calmly and discreetly.",
    vocabularyTarget: "45 words",
    listeningTarget: "3 tasks",
    speakingTarget: "2 prompts",
    testTarget: "1 security quiz"
  },
  {
    title: "Crew communication and CRM",
    goal: "Train closed-loop communication, handover language, and situational awareness.",
    vocabularyTarget: "45 words",
    listeningTarget: "4 tasks",
    speakingTarget: "3 prompts",
    testTarget: "1 communication drill"
  },
  {
    title: "Announcements and listening",
    goal: "Build confidence with PA announcements and announcement-style listening tasks.",
    vocabularyTarget: "35 words",
    listeningTarget: "5 tasks",
    speakingTarget: "2 prompts",
    testTarget: "1 announcement test"
  },
  {
    title: "Speaking fluency",
    goal: "Deliver longer, smoother answers with natural grammar and professional tone.",
    vocabularyTarget: "35 words",
    listeningTarget: "2 tasks",
    speakingTarget: "5 prompts",
    testTarget: "1 speaking assessment"
  },
  {
    title: "Interview answers",
    goal: "Use STAR answers and professional storytelling under pressure.",
    vocabularyTarget: "35 words",
    listeningTarget: "2 tasks",
    speakingTarget: "5 prompts",
    testTarget: "1 interview mock"
  },
  {
    title: "Mock training week",
    goal: "Combine vocabulary, listening, speaking, scenarios, and short mock tests.",
    vocabularyTarget: "60 words",
    listeningTarget: "5 tasks",
    speakingTarget: "4 prompts",
    testTarget: "2 mixed mocks"
  },
  {
    title: "Final review",
    goal: "Review weak areas, rebuild confidence, and reduce mistakes before Dubai training.",
    vocabularyTarget: "60 words",
    listeningTarget: "5 tasks",
    speakingTarget: "5 prompts",
    testTarget: "1 readiness test"
  }
] as const;

export const dubaiPreparationWeeks: DubaiPreparationWeek[] = weeks.map((week, index) => ({
  week: index + 1,
  title: week.title,
  goal: week.goal,
  dailyTasks: [
    `Vocabulary target: ${week.vocabularyTarget}.`,
    `Listening target: ${week.listeningTarget}.`,
    `Speaking target: ${week.speakingTarget}.`,
    `Test target: ${week.testTarget}.`
  ],
  recommendedSections: index < 4 ? ["Daily Vocabulary", "Video Learning", "Shadowing"] : index < 8 ? ["Announcement Trainer", "Listening", "Speaking Lab"] : ["Coach", "Daily Training", "C1 Preparation"],
  reviewCheckpoint: `By the end of week ${index + 1}, you should explain ${week.title.toLowerCase()} in clear B2/C1 English without hesitating.`
}));

