import type { Scenario } from "@/lib/types";

const checklist = ["Safety first", "Calm communication", "Polite language", "Inform senior crew / purser", "Inform captain when needed", "Use correct aviation terminology", "Follow general procedure"];

const scenarioSeeds = [
  ["Passenger refuses to fasten seatbelt", "Seatbelt Sign", "May I kindly ask you to fasten your seatbelt for take-off?", "Explain calmly that the seatbelt is required while the sign is on, then inform senior crew if the passenger still refuses."],
  ["Smoke in the galley", "Fire", "Inform senior crew immediately and use clear smoke/fire vocabulary.", "Stay calm, report the smoke location, keep passengers away, and follow crew instructions."],
  ["Oven fire", "Fire", "Call for support and communicate the heat source clearly.", "Report the oven fire, protect the area, and follow general crew emergency communication."],
  ["Passenger feels dizzy", "Medical", "Ask simple questions and inform senior crew.", "Use calm medical vocabulary, ask about symptoms, and call for assistance."],
  ["Passenger has allergic reaction", "Medical", "Ask about allergy and medication, then inform senior crew.", "Stay calm, gather information, and communicate symptoms clearly."],
  ["Child is choking", "Medical", "Call for help immediately and use clear medical words.", "Alert senior crew, request medical support if needed, and keep communication calm."],
  ["Passenger becomes aggressive", "Security", "Use calm boundaries and request support.", "Avoid arguing, speak calmly, and inform senior crew."],
  ["Passenger finds suspicious bag", "Security", "Do not touch it unnecessarily; report discreetly.", "Use discreet communication and inform senior crew."],
  ["Emergency exit passenger briefing", "Safety", "Use clear simple instructions.", "Confirm the passenger understands the exit responsibilities in general terms."],
  ["Decompression event", "Emergency", "Use short urgent commands and follow crew instructions.", "Use clear emergency vocabulary and focus on safety."],
  ["Emergency landing preparation", "Emergency", "Use calm, direct safety language.", "Explain brace position vocabulary and follow crew communication."],
  ["Water landing / ditching", "Emergency", "Use life jacket and exit vocabulary carefully.", "Communicate calmly and avoid inventing official procedures."],
  ["Passenger complains about meal", "Service", "Apologize and offer available alternatives.", "Show empathy, explain options, and follow service recovery steps."],
  ["Business class passenger is upset", "Service", "Listen actively and offer professional recovery.", "Acknowledge the concern and escalate if needed."],
  ["Passenger uses phone during take-off", "Safety", "Make a polite safety request.", "Ask the passenger to follow safety instructions and inform senior crew if they refuse."]
];

export const scenarios: Scenario[] = scenarioSeeds.map(([situation, category, best, modelAnswer], index) => ({
  id: `sc-${String(index + 1).padStart(2, "0")}`,
  category,
  situation,
  choices: [
    { id: "a", text: best },
    { id: "b", text: "Ignore the situation and continue service." },
    { id: "c", text: "Use informal language and handle it alone." }
  ],
  bestChoiceId: "a",
  checklist,
  modelAnswer
}));
