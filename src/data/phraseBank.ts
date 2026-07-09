import type { PhraseEntry } from "@/lib/types";

const seeds = [
  ["Training classroom", "Please identify the hazard and explain your immediate priority.", "Instructor-style assessment command.", "During classroom scenarios or role-play debriefs."],
  ["Training classroom", "Verbalize your actions as you complete the scenario.", "Say clearly what you are doing and why.", "During practical demonstrations."],
  ["Training classroom", "What is your escalation point in this situation?", "Ask when the trainee should involve senior crew.", "During safety, security, or medical role-play."],
  ["Training classroom", "Use closed-loop communication to confirm the instruction.", "Repeat key information to confirm understanding.", "During teamwork and safety communication practice."],
  ["Training classroom", "Maintain situational awareness and reassess continuously.", "Stay aware of changes and review the situation again.", "During abnormal situation scenarios."],
  ["Safety", "I have identified a non-normal situation and I am informing the senior crew member.", "Clear reporting phrase for an unusual condition.", "When describing a safety concern in training."],
  ["Safety", "The equipment appears unserviceable and requires further checking.", "Report equipment that may not be ready for use.", "During safety equipment vocabulary practice."],
  ["Safety", "There is a potential ignition source near combustible material.", "Describe a possible fire risk.", "During fire and smoke scenarios."],
  ["Safety", "I can see smoke density increasing in this area.", "Describe worsening smoke conditions.", "During fire/smoke communication practice."],
  ["Medical", "The passenger has an altered level of consciousness.", "Report that a passenger is not responding normally.", "During medical communication practice."],
  ["Medical", "The passenger appears to be in respiratory distress.", "Report visible breathing difficulty.", "During onboard medical scenarios."],
  ["Medical", "I need to gather symptoms, onset time, and relevant medical history.", "Collect important medical information in a general way.", "During passenger medical questioning."],
  ["Medical", "The symptoms may indicate a severe allergic reaction.", "Describe a possible serious allergy.", "During allergy/anaphylaxis vocabulary practice."],
  ["Security", "The behavior is disruptive and may require discreet escalation.", "Describe a security concern professionally.", "During unruly passenger role-play."],
  ["Security", "I will avoid alarming passengers and report the concern discreetly.", "Explain calm security communication.", "When handling suspicious behavior or items."],
  ["Service recovery", "I acknowledge the inconvenience and will check the available recovery options.", "Professional complaint response.", "When a service lapse occurs."],
  ["Service recovery", "I understand this is frustrating; let me find the most practical solution.", "Empathy plus action.", "During complaint handling."],
  ["Interview phrases", "I rely on clear communication, cultural sensitivity, and calm decision-making.", "Advanced interview phrase.", "When describing cabin crew strengths."],
  ["Interview phrases", "I would escalate the concern if passenger safety or compliance is affected.", "Safety-focused interview response.", "When answering safety-rule questions."],
  ["Boarding", "Welcome on board.", "A polite greeting.", "When passengers enter the aircraft."],
  ["Boarding", "May I see your boarding pass, please?", "A polite request for travel information.", "When helping a passenger find a seat."],
  ["Safety", "Please fasten your seatbelt.", "Ask someone to secure their seatbelt.", "When the seatbelt sign is on."],
  ["Safety", "Please keep the aisle clear.", "Ask passengers not to block the aisle.", "During boarding, service, or safety checks."],
  ["Service", "Would you prefer tea, coffee, or juice?", "Offer beverage choices.", "During beverage service."],
  ["Service", "I am sorry, that option is not available today.", "A polite service recovery phrase.", "When an item is unavailable."],
  ["Medical", "Are you feeling dizzy or short of breath?", "Ask about symptoms.", "During a general medical communication situation."],
  ["Medical", "I will call for assistance.", "Reassure and explain next action.", "When a passenger needs help."],
  ["Conflict resolution", "I understand your concern.", "Show empathy.", "When a passenger is upset."],
  ["Conflict resolution", "Let me check what I can do for you.", "Offer practical support.", "During a complaint."],
  ["Security", "I need to inform the senior crew member.", "Explain escalation politely.", "For unusual or safety-related concerns."],
  ["Security", "Please do not leave your bag unattended.", "Give a security reminder.", "When baggage is unattended."],
  ["PA announcements", "Cabin crew, seats for take-off.", "Crew instruction phrase.", "Before departure."],
  ["PA announcements", "Ladies and gentlemen, we are preparing for landing.", "Passenger announcement.", "Before arrival."],
  ["Interview phrases", "I enjoy working with people from different cultures.", "Interview motivation phrase.", "When explaining cabin crew interest."],
  ["Interview phrases", "I stay calm by focusing on the next practical step.", "Stress-management phrase.", "When answering stress questions."]
];

export const phraseBank: PhraseEntry[] = seeds.map(([category, phrase, meaning, whenToUse], index) => ({
  id: `ph-${String(index + 1).padStart(2, "0")}`,
  category,
  phrase,
  meaning,
  whenToUse
}));
