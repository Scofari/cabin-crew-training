import type { ListeningTask } from "@/lib/types";

const phrases = [
  "Cabin crew, prepare doors for departure and cross-check.",
  "Ladies and gentlemen, please fasten your seatbelts.",
  "Purser to all crew stations.",
  "Cabin crew, seats for take-off.",
  "Brace, brace.",
  "Leave everything and move quickly.",
  "Is there a doctor or medical professional on board?",
  "Please place your baggage in the overhead bin.",
  "The seatbelt sign is now on.",
  "Please return your seat to the upright position.",
  "We will begin our meal service shortly.",
  "Please keep the aisle clear.",
  "Do not inflate your life jacket inside the cabin.",
  "Please remain seated until the aircraft stops.",
  "May I see your boarding pass, please?",
  "This item is not permitted on board.",
  "I understand your concern and I will check for you.",
  "Please stay calm and follow the crew instructions.",
  "We are preparing the cabin for landing.",
  "Thank you for flying with us today."
];

export const listeningTasks: ListeningTask[] = phrases.map((phrase, index) => ({
  id: `li-${String(index + 1).padStart(2, "0")}`,
  phrase,
  question: "What is the main meaning of the announcement?",
  options: [
    { id: "a", text: phrase.includes("seatbelt") || phrase.includes("take-off") || phrase.includes("landing") ? "A safety instruction" : "A professional cabin announcement" },
    { id: "b", text: "A hotel reservation" },
    { id: "c", text: "A shopping request" }
  ],
  answer: "a",
  explanation: "The phrase is common cabin crew English. Listen for the key action words and the passenger instruction."
}));
