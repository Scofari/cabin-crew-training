import { flashcards } from "@/data/flashcards";
import { listeningTasks } from "@/data/listening";
import { modules } from "@/data/modules";
import { quizQuestions } from "@/data/quizzes";
import type { ProgressState, TrackId } from "@/lib/types";

export const emptyProgress: ProgressState = {
  completedLessons: [],
  flashcards: {},
  quizScores: {},
  scenarioAnswers: {},
  listeningScores: {},
  interviewAnswers: {},
  phraseAttempts: {},
  dayInLife: {},
  finalExamBest: 0,
  speakingSessions: 0,
  studyMinutes: 0,
  studyDates: [],
  videoCompletions: [],
  streak: { lastStudyDate: "", count: 0 }
};

export function daysUntilDubaiTraining() {
  const now = new Date();
  const year = now.getMonth() > 9 || (now.getMonth() === 9 && now.getDate() > 21) ? now.getFullYear() + 1 : now.getFullYear();
  const target = new Date(year, 9, 21);
  return Math.max(0, Math.ceil((target.getTime() - now.getTime()) / 86400000));
}

export function scoreAverage(values: number[]) {
  if (!values.length) return 0;
  return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
}

export function trackLessonScore(progress: ProgressState, trackId: TrackId) {
  const lessons = modules.filter((module) => module.trackId === trackId).flatMap((module) => module.lessons);
  if (!lessons.length) return 0;
  return Math.round((lessons.filter((lesson) => progress.completedLessons.includes(lesson.id)).length / lessons.length) * 100);
}

export function readinessScores(progress: ProgressState) {
  const vocabulary = Math.round((Object.keys(progress.flashcards).length / flashcards.length) * 100);
  const safetyQuizScores = Object.entries(progress.quizScores)
    .filter(([id]) => quizQuestions.find((question) => question.id === id)?.category.toLowerCase().includes("safety"))
    .map(([, score]) => score);
  const serviceQuizScores = Object.entries(progress.quizScores)
    .filter(([id]) => quizQuestions.find((question) => question.id === id)?.category.toLowerCase().includes("service"))
    .map(([, score]) => score);
  const firstAidQuizScores = Object.entries(progress.quizScores)
    .filter(([id]) => quizQuestions.find((question) => question.id === id)?.category.toLowerCase().includes("medical") || quizQuestions.find((question) => question.id === id)?.category.toLowerCase().includes("first"))
    .map(([, score]) => score);
  const listening = Math.round((Object.keys(progress.listeningScores).length / listeningTasks.length) * 100);
  const interview = Math.min(100, Math.round((Object.keys(progress.interviewAnswers).length / 12) * 100));
  const scores = {
    vocabulary,
    safety: Math.max(trackLessonScore(progress, "safety"), scoreAverage(safetyQuizScores)),
    firstAid: Math.max(trackLessonScore(progress, "first-aid"), scoreAverage(firstAidQuizScores)),
    service: Math.max(trackLessonScore(progress, "service"), scoreAverage(serviceQuizScores)),
    listening,
    interview,
    finalExam: progress.finalExamBest
  };
  return {
    ...scores,
    overall: scoreAverage(Object.values(scores))
  };
}

export function weakAreas(progress: ProgressState) {
  const scores = readinessScores(progress);
  return [
    ["Vocabulary", scores.vocabulary],
    ["Safety", scores.safety],
    ["First Aid", scores.firstAid],
    ["Service", scores.service],
    ["Listening", scores.listening],
    ["Interview", scores.interview]
  ]
    .filter(([, score]) => Number(score) < 70)
    .sort((a, b) => Number(a[1]) - Number(b[1]))
    .map(([label]) => String(label));
}

export function weeklyStreak(progress: ProgressState) {
  const weekAgo = Date.now() - 7 * 86400000;
  return progress.studyDates.filter((date) => new Date(date).getTime() >= weekAgo).length;
}

export function c1Readiness(progress: ProgressState) {
  return Math.min(100, Math.round((readinessScores(progress).overall + progress.speakingSessions * 2 + progress.studyMinutes / 12) / 3));
}

export function dueTodayCount(progress: ProgressState) {
  return Object.values(progress.flashcards).filter((review) => new Date(review.nextReviewDate).getTime() <= Date.now()).length;
}

export function vocabularyRetention(progress: ProgressState) {
  const reviews = Object.values(progress.flashcards);
  if (!reviews.length) return 0;
  const retained = reviews.filter((review) => review.difficulty === "good" || review.difficulty === "easy").length;
  return Math.round((retained / reviews.length) * 100);
}

export function listeningAccuracy(progress: ProgressState) {
  const scores = Object.values(progress.listeningScores);
  return scoreAverage(scores);
}

export function speakingPracticeMinutes(progress: ProgressState) {
  return progress.speakingSessions * 5;
}
