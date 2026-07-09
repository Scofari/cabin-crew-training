import type { Module, QuizQuestion, Track } from "@/lib/types";

const miniQuiz = (id: string, prompt: string, answer = "a"): QuizQuestion => ({
  id,
  type: "multiple-choice",
  category: "Lesson check",
  prompt,
  options: [
    { id: "a", text: "Use calm, clear cabin crew English." },
    { id: "b", text: "Ignore the passenger until later." },
    { id: "c", text: "Use informal slang." }
  ],
  answer,
  explanation: "Professional cabin crew communication is calm, clear, polite, and safety focused.",
  hints: ["Think about tone.", "Choose the safest professional option.", "Cabin crew language should be calm and clear."]
});

const lesson = (moduleId: string, slug: string, title: string, vocabulary: string[], phrase: string, scenarioTask: string) => ({
  id: `${moduleId}-${slug}`,
  slug,
  moduleId,
  title,
  explanation: `${title} is important for international cabin crew preparation because it helps you understand instructions, communicate clearly, and support passengers with professional English.`,
  vocabulary,
  phrases: [phrase, "Please follow the crew instructions for your safety.", "I will inform the senior crew member."],
  hint: "Use simple, polite, safety-focused English. This app teaches vocabulary and preparation, not official procedures.",
  miniQuiz: miniQuiz(`${moduleId}-${slug}-mini`, `What is the best communication style for ${title.toLowerCase()}?`),
  scenarioTask
});

export const modules: Module[] = [
  {
    id: "safety-terminology",
    slug: "basic-terminology",
    trackId: "safety",
    title: "Basic Terminology",
    summary: "Aircraft zones, cabin features, seats, and flight phases.",
    topics: ["Aircraft parts", "Cabin features", "Passenger seat features", "Flight phases"],
    lessons: [
      lesson("safety-terminology", "aircraft-zones", "Aircraft Parts and Zones", ["flight deck", "cabin", "galley", "lavatory"], "The galley is located at the rear of the cabin.", "Explain where a passenger can find the lavatory."),
      lesson("safety-terminology", "seat-features", "Passenger Seat Features", ["seatbelt", "tray table", "seat pocket", "call bell"], "Please keep your seatbelt fastened while seated.", "Ask a passenger to secure their tray table.")
    ]
  },
  {
    id: "safety-equipment",
    slug: "safety-equipment",
    trackId: "safety",
    title: "Safety and Emergency Equipment",
    summary: "General vocabulary for onboard safety equipment.",
    topics: ["Oxygen bottle", "Fire extinguisher", "Life jacket", "AED", "First aid kit"],
    lessons: [
      lesson("safety-equipment", "equipment-names", "Types of Safety Equipment", ["oxygen bottle", "fire extinguisher", "AED", "life jacket"], "The equipment must be checked before the flight.", "Describe an item as serviceable or unserviceable."),
      lesson("safety-equipment", "pre-flight-check", "Pre-flight Check Vocabulary", ["tamper seal", "pressure gauge", "green zone", "serviceable"], "The pressure gauge is in the green zone.", "Report a missing tamper seal.")
    ]
  },
  {
    id: "safety-emergency",
    slug: "emergency-situations",
    trackId: "safety",
    title: "Emergency Situations",
    summary: "Vocabulary for decompression, smoke, fire, evacuation, and ditching.",
    topics: ["Decompression", "Fire and smoke", "Brace position", "Evacuation"],
    lessons: [
      lesson("safety-emergency", "fire-smoke", "Fire and Smoke", ["smoke", "heat source", "fire extinguisher", "smoke hood"], "I can smell smoke in the galley.", "Tell the purser about smoke using clear English."),
      lesson("safety-emergency", "evacuation-words", "Evacuation Commands", ["brace position", "emergency exit", "slide", "evacuation"], "Leave everything and move quickly.", "Choose strong, clear words in an urgent situation.")
    ]
  },
  {
    id: "first-aid-basics",
    slug: "medical-basics",
    trackId: "first-aid",
    title: "Medical Basics",
    summary: "General first aid vocabulary for onboard communication.",
    topics: ["Casualty", "Airway", "Breathing", "Circulation", "Primary survey"],
    lessons: [
      lesson("first-aid-basics", "primary-survey", "Primary Survey Vocabulary", ["casualty", "airway", "breathing", "circulation"], "The passenger says she feels dizzy.", "Ask simple questions to understand a passenger's condition."),
      lesson("first-aid-basics", "medical-report", "Medical Communication", ["symptoms", "medical professional", "report", "captain"], "Is there a doctor or medical professional on board?", "Summarize symptoms for the senior crew member.")
    ]
  },
  {
    id: "first-aid-cases",
    slug: "common-onboard-cases",
    trackId: "first-aid",
    title: "Common Onboard Medical Cases",
    summary: "Vocabulary for common passenger medical situations.",
    topics: ["Fainting", "Asthma", "Allergy", "Seizure", "Panic attack"],
    lessons: [
      lesson("first-aid-cases", "breathing-cases", "Breathing and Allergy Cases", ["asthma attack", "allergic reaction", "hyperventilation"], "Are you having difficulty breathing?", "Use calm words with a passenger who is short of breath."),
      lesson("first-aid-cases", "injury-cases", "Injuries and Burns", ["bleeding", "burn", "fracture", "first aid kit"], "Please remain still while I call for assistance.", "Explain an injury to the purser.")
    ]
  },
  {
    id: "service-passengers",
    slug: "passenger-service",
    trackId: "service",
    title: "Passenger Service",
    summary: "Boarding, meal service, beverage service, and hospitality.",
    topics: ["Greeting", "Boarding assistance", "Meal service", "Special meals"],
    lessons: [
      lesson("service-passengers", "boarding-service", "Boarding Assistance", ["boarding pass", "overhead bin", "aisle seat", "welcome"], "Welcome on board. May I see your boarding pass?", "Help a passenger find their seat politely."),
      lesson("service-passengers", "meal-service", "Meal and Beverage Service", ["meal service", "beverage", "special meal", "tray"], "Would you prefer chicken or vegetarian today?", "Respond to a passenger whose meal is unavailable.")
    ]
  },
  {
    id: "service-communication",
    slug: "communication-skills",
    trackId: "service",
    title: "Communication Skills",
    summary: "Polite requests, service recovery, and conflict handling.",
    topics: ["Softening phrases", "Active listening", "Apology", "Escalation"],
    lessons: [
      lesson("service-communication", "polite-requests", "Polite Requests", ["request", "apology", "reassurance", "clarification"], "May I kindly ask you to fasten your seatbelt?", "Ask a passenger to follow a rule professionally."),
      lesson("service-communication", "difficult-passengers", "Difficult Passenger Handling", ["complaint", "empathy", "service recovery", "escalation"], "I understand your concern. Let me see what I can do.", "Handle a complaint with empathy.")
    ]
  },
  {
    id: "service-interview",
    slug: "interview-preparation",
    trackId: "service",
    title: "Interview Preparation",
    summary: "STAR answers and professional cabin crew interview English.",
    topics: ["Tell me about yourself", "Customer service", "Teamwork", "Stress"],
    lessons: [
      lesson("service-interview", "star-method", "STAR Method", ["situation", "task", "action", "result"], "In that situation, my task was to support the customer calmly.", "Build a short STAR answer about teamwork."),
      lesson("service-interview", "motivation", "Cabin Crew Motivation", ["hospitality", "professionalism", "cultural awareness"], "I want to work in an international environment where service and safety matter.", "Explain why cabin crew is a good fit for you.")
    ]
  }
];

export const tracks: Track[] = [
  {
    id: "safety",
    slug: "safety-security",
    title: "Safety & Security",
    description: "Vocabulary for aircraft areas, equipment, emergencies, and aviation security.",
    modules: modules.filter((module) => module.trackId === "safety")
  },
  {
    id: "first-aid",
    slug: "first-aid",
    title: "First Aid",
    description: "General medical English for communicating about passenger health situations.",
    modules: modules.filter((module) => module.trackId === "first-aid")
  },
  {
    id: "service",
    slug: "service-communication",
    title: "Service & Communication",
    description: "Passenger service, professional phrases, conflict handling, and interview English.",
    modules: modules.filter((module) => module.trackId === "service")
  }
];
