export type TrackId = "safety" | "first-aid" | "service";
export type Difficulty = "easy" | "medium" | "hard";
export type ReviewRating = "again" | "hard" | "good" | "easy";
export type QuizType = "multiple-choice" | "true-false" | "fill-blank" | "match" | "select-all" | "scenario";

export type Lesson = {
  id: string;
  slug: string;
  moduleId: string;
  title: string;
  explanation: string;
  vocabulary: string[];
  phrases: string[];
  hint: string;
  miniQuiz: QuizQuestion;
  scenarioTask: string;
};

export type Module = {
  id: string;
  slug: string;
  trackId: TrackId;
  title: string;
  summary: string;
  topics: string[];
  lessons: Lesson[];
};

export type Track = {
  id: TrackId;
  slug: string;
  title: string;
  description: string;
  modules: Module[];
};

export type Flashcard = {
  id: string;
  term: string;
  definition: string;
  exampleSentence: string;
  category: string;
  difficulty: Difficulty;
};

export type QuizOption = {
  id: string;
  text: string;
};

export type QuizQuestion = {
  id: string;
  type: QuizType;
  category: string;
  prompt: string;
  options: QuizOption[];
  answer: string | string[];
  explanation: string;
  hints: [string, string, string];
};

export type Scenario = {
  id: string;
  category: string;
  situation: string;
  choices: QuizOption[];
  bestChoiceId: string;
  checklist: string[];
  modelAnswer: string;
};

export type ListeningTask = {
  id: string;
  phrase: string;
  question: string;
  options: QuizOption[];
  answer: string;
  explanation: string;
};

export type InterviewQuestion = {
  id: string;
  question: string;
  starGuide: string;
  exampleAnswer: string;
  checklist: string[];
};

export type PhraseEntry = {
  id: string;
  category: string;
  phrase: string;
  meaning: string;
  whenToUse: string;
};

export type AircraftZone = {
  id: string;
  label: string;
  definition: string;
  exampleSentence: string;
  vocabulary: string[];
  miniQuiz: QuizQuestion;
  x: number;
  y: number;
  width: number;
  height: number;
};

export type Aircraft = {
  id: string;
  name: string;
  summary: string;
  zones: AircraftZone[];
};

export type DayStep = {
  id: string;
  title: string;
  explanation: string;
  prompt: string;
  options: QuizOption[];
  answer: string;
  modelAnswer: string;
};

export type FlashcardReview = {
  nextReviewDate: string;
  difficulty: ReviewRating;
  reviewCount: number;
  lastReviewedAt: string;
};

export type ProgressState = {
  completedLessons: string[];
  flashcards: Record<string, FlashcardReview>;
  quizScores: Record<string, number>;
  scenarioAnswers: Record<string, { answer: string; score: number }>;
  listeningScores: Record<string, number>;
  interviewAnswers: Record<string, string>;
  phraseAttempts: Record<string, string>;
  dayInLife: Record<string, boolean>;
  finalExamBest: number;
  speakingSessions: number;
  studyMinutes: number;
  studyDates: string[];
  videoCompletions: string[];
  streak: { lastStudyDate: string; count: number };
};

export type AdvancedTrainingModuleId =
  | "aviation-english"
  | "aircraft-operations"
  | "airport-operations"
  | "crew-communication"
  | "professional-service"
  | "advanced-safety"
  | "advanced-medical"
  | "professional-interview";

export type AdvancedVocabularyCard = {
  id: string;
  term: string;
  definition: string;
  pronunciation: string;
  exampleSentence: string;
  b2Explanation: string;
  c1Explanation: string;
  synonym: string;
  opposite?: string;
  category: string;
  module: AdvancedTrainingModuleId;
  difficulty: Difficulty;
};

export type AdvancedTrainingModule = {
  id: AdvancedTrainingModuleId;
  title: string;
  summary: string;
  focus: string[];
};

export type NativePhrase = {
  id: string;
  category: string;
  basic: string;
  professional: string;
  meaning: string;
  whenToUse: string;
};

export type AnnouncementExample = {
  id: string;
  category: string;
  title: string;
  announcement: string;
  context: string;
  keyVocabulary: string[];
};

export type AdvancedInterviewQuestion = {
  id: string;
  category: string;
  question: string;
  starGuidance: string;
  weakAnswer: string;
  goodAnswer: string;
  excellentAnswer: string;
  commonMistakes: string[];
  vocabularyBooster: string[];
};

export type DubaiPreparationWeek = {
  week: number;
  title: string;
  goal: string;
  dailyTasks: string[];
  recommendedSections: string[];
  reviewCheckpoint: string;
};
