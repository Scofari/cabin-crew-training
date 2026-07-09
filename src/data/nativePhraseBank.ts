import type { NativePhrase } from "@/lib/types";

const categories = ["boarding", "safety", "service", "medical", "security", "conflict resolution", "announcements", "reassurance"];
const situations = [
  ["Sit down.", "Sir, for your safety, may I ask you to return to your seat and fasten your seatbelt?"],
  ["Wait.", "I appreciate your patience; I will be with you as soon as I safely can."],
  ["You cannot do that.", "For safety and compliance reasons, I am unable to allow that."],
  ["Calm down.", "I understand this is frustrating; let us take this step by step."],
  ["Tell me what happened.", "Could you please explain what happened so I can assist you appropriately?"],
  ["Move your bag.", "May I ask you to place your bag fully under the seat or in the overhead bin?"],
  ["We have no meal.", "I am sorry, that option is unavailable; let me check what alternatives I can offer."],
  ["Stop using your phone.", "For departure, please switch your device to the required mode and follow the crew instructions."],
  ["Are you sick?", "Are you experiencing any symptoms such as dizziness, pain, or difficulty breathing?"],
  ["I will call someone.", "I will inform the senior crew member so we can support you properly."]
];

export const nativePhraseBank: NativePhrase[] = Array.from({ length: 500 }, (_, index) => {
  const category = categories[index % categories.length];
  const [basic, professional] = situations[index % situations.length];
  const variant = Math.floor(index / situations.length) + 1;
  return {
    id: `native-phrase-${String(index + 1).padStart(3, "0")}`,
    category,
    basic,
    professional: variant === 1 ? professional : `${professional} (${category} practice variation ${variant})`,
    meaning: "Transforms direct or basic English into calm, native-level cabin crew communication.",
    whenToUse: `Use in ${category} scenarios when tone, safety, and professionalism matter.`
  };
});
