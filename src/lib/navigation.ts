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
  { href: "/dubai-preparation", label: "Dubai Preparation", short: "Dubai" },
  { href: "/aircraft", label: "Aircraft", short: "Plane" },
  { href: "/day-in-the-life", label: "Day in the Life", short: "Day" },
  { href: "/phrase-bank", label: "Phrase Bank", short: "Words" }
] as const;

export const primaryNavItems = navItems.slice(0, 8);
export const secondaryNavItems = navItems.slice(8);
