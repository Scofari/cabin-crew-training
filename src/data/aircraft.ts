import type { Aircraft, AircraftZone } from "@/lib/types";

const zoneQuiz = (id: string, label: string) => ({
  id: `${id}-quiz`,
  type: "multiple-choice" as const,
  category: "Aircraft",
  prompt: `What is the best simple definition of ${label}?`,
  options: [
    { id: "a", text: `A cabin area or feature called ${label}.` },
    { id: "b", text: "A passenger meal choice." },
    { id: "c", text: "A hotel reception area." }
  ],
  answer: "a",
  explanation: `${label} is part of aircraft familiarization vocabulary.`,
  hints: ["Look at the aircraft diagram.", "Think about cabin zones.", "The answer names an aircraft area or feature."] as [string, string, string]
});

const zones = (prefix: string): AircraftZone[] => [
  {
    id: `${prefix}-flight-deck`,
    label: "Flight deck",
    definition: "The area where pilots control the aircraft.",
    exampleSentence: "The captain is on the flight deck.",
    vocabulary: ["captain", "first officer", "cockpit"],
    miniQuiz: zoneQuiz(`${prefix}-flight-deck`, "flight deck"),
    x: 6,
    y: 38,
    width: 13,
    height: 24
  },
  {
    id: `${prefix}-cabin`,
    label: "Cabin",
    definition: "The passenger seating area.",
    exampleSentence: "The cabin is ready for boarding.",
    vocabulary: ["aisle", "seat", "passenger"],
    miniQuiz: zoneQuiz(`${prefix}-cabin`, "cabin"),
    x: 20,
    y: 28,
    width: 46,
    height: 44
  },
  {
    id: `${prefix}-galley`,
    label: "Galley",
    definition: "The aircraft kitchen area.",
    exampleSentence: "Meals are prepared in the galley.",
    vocabulary: ["oven", "cart", "meal service"],
    miniQuiz: zoneQuiz(`${prefix}-galley`, "galley"),
    x: 66,
    y: 29,
    width: 10,
    height: 18
  },
  {
    id: `${prefix}-lavatory`,
    label: "Lavatory",
    definition: "The aircraft toilet.",
    exampleSentence: "The lavatory is at the rear of the cabin.",
    vocabulary: ["occupied", "vacant", "passenger"],
    miniQuiz: zoneQuiz(`${prefix}-lavatory`, "lavatory"),
    x: 66,
    y: 53,
    width: 10,
    height: 18
  },
  {
    id: `${prefix}-jumpseat`,
    label: "Jumpseat",
    definition: "A seat used by cabin crew.",
    exampleSentence: "Cabin crew sit on jumpseats for take-off and landing.",
    vocabulary: ["harness", "crew seat", "station"],
    miniQuiz: zoneQuiz(`${prefix}-jumpseat`, "jumpseat"),
    x: 77,
    y: 36,
    width: 8,
    height: 12
  },
  {
    id: `${prefix}-exits`,
    label: "Emergency exits",
    definition: "Exits used in emergency situations.",
    exampleSentence: "Emergency exits must remain clear.",
    vocabulary: ["exit row", "slide", "evacuation"],
    miniQuiz: zoneQuiz(`${prefix}-exits`, "emergency exits"),
    x: 34,
    y: 18,
    width: 14,
    height: 10
  },
  {
    id: `${prefix}-bins`,
    label: "Overhead bins",
    definition: "Storage compartments above passenger seats.",
    exampleSentence: "Please place your bag in the overhead bin.",
    vocabulary: ["baggage", "stow", "secure"],
    miniQuiz: zoneQuiz(`${prefix}-bins`, "overhead bins"),
    x: 23,
    y: 72,
    width: 38,
    height: 10
  }
];

export const aircraft: Aircraft[] = [
  {
    id: "a380",
    name: "Airbus A380",
    summary: "A large wide-body aircraft used for long-haul routes. This diagram is a simple project-owned study illustration.",
    zones: zones("a380")
  },
  {
    id: "b777",
    name: "Boeing 777",
    summary: "A wide-body aircraft commonly used internationally. This diagram is a simple project-owned study illustration.",
    zones: zones("b777")
  }
];
