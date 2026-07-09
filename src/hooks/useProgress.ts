"use client";

import { useMemo } from "react";
import { emptyProgress, readinessScores, weakAreas } from "@/lib/progress";
import type { ProgressState, ReviewRating } from "@/lib/types";
import { useLocalStorage } from "./useLocalStorage";

export function useProgress() {
  const [progress, setProgress, reset, ready] = useLocalStorage<ProgressState>("cca-progress-v1", emptyProgress);

  const api = useMemo(() => ({
    markLessonComplete: (lessonId: string) =>
      setProgress((current) => ({
        ...current,
        completedLessons: current.completedLessons.includes(lessonId)
          ? current.completedLessons
          : [...current.completedLessons, lessonId]
      })),
    saveQuizScore: (id: string, score: number) =>
      setProgress((current) => ({ ...current, quizScores: { ...current.quizScores, [id]: score } })),
    saveListeningScore: (id: string, score: number) =>
      setProgress((current) => ({ ...current, listeningScores: { ...current.listeningScores, [id]: score } })),
    saveScenarioAnswer: (id: string, answer: string, score: number) =>
      setProgress((current) => ({ ...current, scenarioAnswers: { ...current.scenarioAnswers, [id]: { answer, score } } })),
    saveInterviewAnswer: (id: string, answer: string) =>
      setProgress((current) => ({ ...current, interviewAnswers: { ...current.interviewAnswers, [id]: answer } })),
    savePhraseAttempt: (id: string, feedback: string) =>
      setProgress((current) => ({ ...current, phraseAttempts: { ...current.phraseAttempts, [id]: feedback } })),
    reviewFlashcard: (id: string, rating: ReviewRating, nextReviewDate: string) =>
      setProgress((current) => ({
        ...current,
        flashcards: {
          ...current.flashcards,
          [id]: {
            nextReviewDate,
            difficulty: rating,
            reviewCount: (current.flashcards[id]?.reviewCount ?? 0) + 1,
            lastReviewedAt: new Date().toISOString()
          }
        }
      })),
    completeDayStep: (id: string) =>
      setProgress((current) => ({ ...current, dayInLife: { ...current.dayInLife, [id]: true } })),
    saveFinalExamBest: (score: number) =>
      setProgress((current) => ({ ...current, finalExamBest: Math.max(current.finalExamBest, score) })),
    recordStudySession: (minutes: number) =>
      setProgress((current) => {
        const today = new Date().toISOString().slice(0, 10);
        return {
          ...current,
          studyMinutes: current.studyMinutes + minutes,
          studyDates: current.studyDates.includes(today) ? current.studyDates : [...current.studyDates, today]
        };
      }),
    recordSpeakingSession: () =>
      setProgress((current) => ({ ...current, speakingSessions: current.speakingSessions + 1 })),
    markVideoComplete: (id: string) =>
      setProgress((current) => ({
        ...current,
        videoCompletions: current.videoCompletions.includes(id) ? current.videoCompletions : [...current.videoCompletions, id]
      })),
    reset
  }), [reset, setProgress]);

  return {
    progress,
    ready,
    scores: readinessScores(progress),
    weakAreas: weakAreas(progress),
    ...api
  };
}
