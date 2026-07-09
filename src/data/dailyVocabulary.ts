import { advancedVocabularyV2 } from "./advancedVocabularyExpanded";
import { crewPhrases } from "./crewPhrases";
import { listeningTasks } from "./listening";

export function getDailyVocabulary(daySeed = new Date()) {
  const dayIndex = Math.floor(daySeed.getTime() / 86400000);
  const vocab = advancedVocabularyV2.slice(dayIndex % 200, (dayIndex % 200) + 10);
  const review = advancedVocabularyV2.slice((dayIndex + 40) % 200, ((dayIndex + 40) % 200) + 5);
  const phrases = crewPhrases.slice(dayIndex % 60, (dayIndex % 60) + 3);
  const listening = listeningTasks[dayIndex % listeningTasks.length];
  return { vocab, review, phrases, listening };
}
