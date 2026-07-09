import type { AnnouncementExample } from "@/lib/types";

const announcementCategories = ["boarding", "departure", "turbulence", "arrival", "security", "medical", "delays"];
const templates = [
  "Ladies and gentlemen, welcome on board. We are preparing the cabin and kindly ask you to follow the crew instructions.",
  "Ladies and gentlemen, we are preparing for departure. Please ensure your seatbelt is fastened and your personal items are safely stowed.",
  "Ladies and gentlemen, the captain has switched on the seatbelt sign due to expected turbulence. Please return to your seat and fasten your seatbelt.",
  "Ladies and gentlemen, we will shortly begin our descent. Please prepare your seat area for arrival.",
  "Ladies and gentlemen, for security reasons, please keep your personal belongings with you at all times.",
  "Ladies and gentlemen, if there is a doctor or medical professional on board, please identify yourself to a crew member.",
  "Ladies and gentlemen, we apologize for the delay and appreciate your patience while we wait for updated information."
];

export const announcements: AnnouncementExample[] = Array.from({ length: 105 }, (_, index) => {
  const category = announcementCategories[index % announcementCategories.length];
  return {
    id: `announcement-${String(index + 1).padStart(3, "0")}`,
    category,
    title: `${category[0].toUpperCase()}${category.slice(1)} announcement ${Math.floor(index / announcementCategories.length) + 1}`,
    announcement: templates[index % templates.length],
    context: `Use this as natural professional airline English for ${category} listening and PA practice.`,
    keyVocabulary: ["kindly", "ensure", "prepare", category]
  };
});
