export const navItems = [
  { href: "/", label: "Dashboard", short: "Home" },
  { href: "/learn", label: "Learn", short: "Learn" },
  { href: "/flashcards", label: "Flashcards", short: "Cards" },
  { href: "/quizzes", label: "Quizzes", short: "Quiz" },
  { href: "/scenarios", label: "Scenarios", short: "Cases" },
  { href: "/listening", label: "Listening", short: "Audio" },
  { href: "/interview", label: "Interview", short: "Talk" },
  { href: "/final-exam", label: "Final Exam", short: "Exam" },
  { href: "/progress", label: "Progress", short: "Stats" },
  { href: "/study-plan", label: "Study Plan", short: "Plan" },
  { href: "/advanced-training", label: "Advanced Training", short: "Adv" },
  { href: "/fluency-academy", label: "Fluency Academy", short: "Flow" },
  { href: "/dubai-preparation", label: "Dubai Preparation", short: "Dubai" },
  { href: "/daily-vocabulary", label: "Daily Vocabulary", short: "DayV" },
  { href: "/video-learning", label: "Video Learning", short: "Video" },
  { href: "/speaking-lab", label: "Speaking Lab", short: "Speak" },
  { href: "/shadowing", label: "Shadowing", short: "Shadow" },
  { href: "/announcement-trainer", label: "Announcement Trainer", short: "Ann" },
  { href: "/reading", label: "Reading", short: "Read" },
  { href: "/daily-training", label: "Daily Training", short: "Train" },
  { href: "/coach", label: "Coach", short: "Coach" },
  { href: "/resources", label: "Resources", short: "Res" },
  { href: "/c1-preparation", label: "C1 Preparation", short: "C1" },
  { href: "/aircraft", label: "Aircraft", short: "Plane" },
  { href: "/day-in-the-life", label: "Day in the Life", short: "Day" },
  { href: "/phrase-bank", label: "Phrase Bank", short: "Words" }
] as const;

export const primaryNavItems = navItems.slice(0, 8);
export const secondaryNavItems = navItems.slice(8);
