import type { DayStep } from "@/lib/types";

const steps = [
  ["Wake up / grooming", "A cabin crew day starts with rest, grooming, documents, and punctuality.", "What would you check before leaving home?", "I would check my grooming, documents, uniform, and report time."],
  ["Pre-flight briefing", "Crew review the flight, service notes, and safety vocabulary in a briefing.", "What communication style should you use?", "I would listen actively, answer clearly, and ask for clarification if needed."],
  ["Boarding", "Passengers enter the aircraft and may need help with seats or bags.", "A passenger cannot find their seat. What do you do?", "I would greet them, check the boarding pass, and guide them politely."],
  ["Safety demo", "Crew communicate important safety information in a professional way.", "What matters most during safety communication?", "I would be clear, visible, calm, and safety focused."],
  ["Take-off", "The cabin must be secure and crew follow instructions.", "A passenger stands up during take-off preparation. What do you do?", "I would politely ask them to sit and fasten their seatbelt, then inform senior crew if needed."],
  ["Cruise service", "Crew provide meals, beverages, and passenger support.", "A passenger asks for a different meal. What do you do?", "I would apologize, check available options, and offer a practical alternative."],
  ["Passenger complaint", "Service recovery requires empathy and calm language.", "What is your first response?", "I would listen, acknowledge the concern, apologize where appropriate, and explain what I can do."],
  ["Medical situation", "Crew use general medical vocabulary and communicate clearly.", "A passenger says they feel dizzy. What do you do?", "I would stay calm, ask simple symptom questions, and inform the senior crew member."],
  ["Landing preparation", "Crew prepare the cabin and use clear safety requests.", "What checks are important in general vocabulary?", "I would check seatbelts, tray tables, seat backs, bags, and aisle clarity in general terms."],
  ["Arrival and debrief", "After arrival, crew complete duties and may discuss learning points.", "How do you finish professionally?", "I would support disembarkation, stay polite, and learn from the debrief."]
];

export const dayInTheLifeSteps: DayStep[] = steps.map(([title, explanation, prompt, modelAnswer], index) => ({
  id: `day-${String(index + 1).padStart(2, "0")}`,
  title,
  explanation,
  prompt,
  options: [
    { id: "a", text: modelAnswer },
    { id: "b", text: "Ignore the situation and wait." },
    { id: "c", text: "Use slang and avoid informing anyone." }
  ],
  answer: "a",
  modelAnswer
}));
