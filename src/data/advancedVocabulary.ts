import type { AdvancedTrainingModule, AdvancedVocabularyCard, AdvancedTrainingModuleId, Difficulty } from "@/lib/types";

export const advancedTrainingModules: AdvancedTrainingModule[] = [
  { id: "aviation-english", title: "Aviation English Advanced", summary: "Operational vocabulary, training-room commands, compliance, mitigation, and disruption language.", focus: ["airworthiness", "dispatch", "contingency", "serviceability"] },
  { id: "aircraft-operations", title: "Aircraft Operations", summary: "A380/B777-style public aircraft terminology, cabin configuration, exits, doors, stations, and checks.", focus: ["door arming", "slide deployment", "cabin secure", "crew stations"] },
  { id: "airport-operations", title: "Airport Operations", summary: "Gate, ramp, apron, runway, passenger flow, ground handling, and turnaround terminology.", focus: ["apron", "pushback", "holding point", "transfer passenger"] },
  { id: "crew-communication", title: "Crew Communication", summary: "Professional interphone, PA, closed-loop communication, and escalation language.", focus: ["cross-check", "all crew stations", "remain seated", "further advised"] },
  { id: "professional-service", title: "Professional Cabin Service", summary: "Premium hospitality, service recovery, cultural sensitivity, and difficult conversations.", focus: ["service lapse", "guest experience", "active listening", "recovery option"] },
  { id: "advanced-safety", title: "Advanced Safety Language", summary: "Emergency, decompression, evacuation, ditching, fire, smoke, and security threat terminology.", focus: ["decompression", "brace", "ditching", "thermal runaway"] },
  { id: "advanced-medical", title: "Advanced Medical Language", summary: "Medical terms translated into plain cabin crew communication context.", focus: ["anaphylaxis", "oxygen saturation", "hypoglycemia", "respiration"] },
  { id: "professional-interview", title: "Professional Interview English", summary: "C1-level interview language for teamwork, customer care, pressure, and cultural awareness.", focus: ["STAR", "competency", "resilience", "professional judgment"] }
];

const moduleTerms: Record<AdvancedTrainingModuleId, string[]> = {
  "aviation-english": ["airworthiness", "dispatch", "turnaround", "contingency", "compliance", "operational readiness", "serviceability", "unserviceable", "redundancy", "mitigation", "operational disruption", "standard operating procedure", "abnormal indication", "performance standard", "risk assessment", "operational constraint", "crew briefing", "debriefing", "line operation", "regulatory requirement", "safety culture", "reporting culture", "time-critical decision", "operational priority", "procedural compliance", "technical defect", "minimum equipment list", "deferred defect", "flight documentation", "operational control", "safety margin", "human factors", "threat and error management", "contingency planning", "crew resource management", "decision-making model", "workload management", "task saturation"],
  "aircraft-operations": ["door arming", "door disarming", "cross-check", "slide deployment", "evacuation command", "aircraft configuration", "cabin secure check", "crew station", "flight attendant panel", "interphone handset", "cabin lighting panel", "emergency exit row", "slide raft", "overwing exit", "pressure seal", "door mode selector", "arming lever", "girt bar", "assist space", "cabin zone", "main deck", "upper deck", "crew rest compartment", "jumpseat harness", "cabin attendant seat", "lavatory smoke detector", "galley insert", "service cart", "stowage compartment", "restraint device", "seat track", "bulkhead partition", "oxygen mask compartment", "passenger service unit", "cabin intercommunication system", "aircraft zoning", "cabin defect", "exit availability"],
  "airport-operations": ["gate", "jet bridge", "apron", "ramp", "pushback", "towbar", "taxiway", "runway", "holding point", "stand", "transit passenger", "transfer passenger", "ground handling", "airside", "landside", "boarding gate", "remote stand", "bus boarding", "gate agent", "load control", "baggage reconciliation", "late passenger", "minimum connection time", "passenger manifest", "boarding sequence", "final call", "security screening", "immigration control", "customs clearance", "departure lounge", "arrival hall", "ramp safety", "airbridge operator", "turnaround coordinator", "slot restriction", "delayed departure", "aircraft stand allocation", "ground power unit"],
  "crew-communication": ["purser", "senior crew member", "all crew stations", "doors for departure", "prepare for arrival", "remain seated", "further advised", "crew coordination", "closed-loop communication", "assertive follow-up", "escalation", "discreet communication", "command voice", "standard phraseology", "PA announcement", "interphone call", "crew signal", "briefing objective", "communication barrier", "language grading", "readback", "acknowledgement", "confirmation check", "instruction clarity", "non-verbal cue", "team briefing", "handover", "passenger reassurance", "incident report", "situation update", "captain notification", "information relay", "communication protocol", "operational message", "urgent call", "calm tone", "concise wording", "professional register"],
  "professional-service": ["service recovery", "guest experience", "premium service", "business class etiquette", "first class etiquette", "active listening", "difficult conversation", "cultural awareness", "passenger dissatisfaction", "missed special meal", "upgrade request", "seat malfunction", "expectation management", "personalized service", "discreet service", "anticipatory service", "hospitality mindset", "empathy statement", "acknowledgement statement", "recovery option", "service lapse", "complaint ownership", "tone management", "rapport building", "special service request", "dietary restriction", "allergen information", "service sequence", "meal preference", "beverage pairing", "premium cabin standard", "customer perception", "cultural sensitivity", "conflict de-escalation", "courtesy language", "service consistency", "guest profile", "professional boundaries"],
  "advanced-safety": ["decompression", "rapid decompression", "gradual decompression", "evacuation", "ditching", "brace position", "emergency landing", "fire fighting terminology", "security threat", "smoke density", "toxic fumes", "thermal runaway", "lithium battery fire", "re-ignition", "containment", "ignition source", "combustible material", "protective breathing equipment", "portable oxygen", "halon extinguisher", "water glycol extinguisher", "emergency signal", "evacuation route", "blocked exit", "usable exit", "crowd control", "passenger flow", "impact position", "post-impact situation", "survival equipment", "life raft", "flotation device", "security breach", "suspicious behavior", "prohibited article", "unruly passenger", "tampering", "sterile flight deck"],
  "advanced-medical": ["airway", "circulation", "respiration", "oxygen saturation", "cardiac arrest", "anaphylaxis", "hypoglycemia", "hyperglycemia", "fracture", "burn severity", "syncope", "seizure", "stroke symptoms", "myocardial infarction", "respiratory distress", "cyanosis", "altered level of consciousness", "airway obstruction", "aspiration", "triage", "contraindication", "medical diversion", "incapacitated passenger", "biohazard", "body fluid spillage", "communicable disease", "vital signs", "pulse rate", "blood pressure", "conscious level", "allergic trigger", "chest discomfort", "shortness of breath", "diabetic emergency", "panic episode", "hyperventilation", "dehydration", "burn assessment"],
  "professional-interview": ["competency-based answer", "STAR framework", "behavioral example", "customer-focused mindset", "resilience", "adaptability", "cultural intelligence", "professional judgment", "team contribution", "conflict resolution", "service excellence", "accountability", "self-awareness", "constructive feedback", "pressure management", "communication style", "leadership potential", "learning agility", "professional image", "ethical decision-making", "reliability", "punctuality", "emotional intelligence", "problem ownership", "positive attitude", "measurable result", "reflective learning", "continuous improvement", "safety mindset", "brand representation", "international environment", "diversity awareness", "guest-oriented language", "calm authority", "situational example", "specific action", "outcome statement", "development area"]
};

const moduleCategories: Record<AdvancedTrainingModuleId, string[]> = {
  "aviation-english": ["Operations", "Compliance", "Training", "Risk"],
  "aircraft-operations": ["A380", "B777", "Doors", "Cabin"],
  "airport-operations": ["Ground", "Passenger Flow", "Ramp", "Terminal"],
  "crew-communication": ["Interphone", "PA", "CRM", "Escalation"],
  "professional-service": ["Premium", "Recovery", "Hospitality", "Conflict"],
  "advanced-safety": ["Emergency", "Fire", "Security", "Evacuation"],
  "advanced-medical": ["Medical", "Symptoms", "First Aid", "Reporting"],
  "professional-interview": ["Interview", "STAR", "Competency", "Mindset"]
};

function pronounce(term: string) {
  return term.split(" ").map((part) => part.replace(/[^a-zA-Z]/g, "").toLowerCase()).filter(Boolean).join(" / ");
}

function difficulty(index: number): Difficulty {
  return index % 7 === 0 ? "medium" : "hard";
}

export const advancedVocabulary: AdvancedVocabularyCard[] = Object.entries(moduleTerms).flatMap(([moduleId, terms]) =>
  terms.map((term, index) => {
    const moduleKey = moduleId as AdvancedTrainingModuleId;
    const category = moduleCategories[moduleKey][index % moduleCategories[moduleKey].length];
    return {
      id: `adv-${moduleKey}-${String(index + 1).padStart(3, "0")}`,
      term,
      definition: `${term} is professional aviation or cabin crew terminology used to discuss ${category.toLowerCase()} topics in a precise way.`,
      pronunciation: pronounce(term),
      exampleSentence: `In a training scenario, the crew member should use "${term}" accurately and explain it in clear professional English.`,
      b2Explanation: `At B2 level, understand the main meaning of "${term}" and use it in a simple cabin crew sentence.`,
      c1Explanation: `At C1 level, use "${term}" to describe context, consequence, priority, and escalation with precise operational language.`,
      synonym: index % 2 === 0 ? "related operational term" : "professional equivalent",
      opposite: index % 3 === 0 ? "normal operation" : undefined,
      category,
      module: moduleKey,
      difficulty: difficulty(index)
    };
  })
);
