"use client";

import type { ReviewRating } from "@/lib/types";
import { useProgress } from "./useProgress";

const intervals: Record<ReviewRating, number> = {
  again: 0,
  hard: 1,
  good: 3,
  easy: 7
};

export function useSpacedRepetition() {
  const progressApi = useProgress();

  const reviewCard = (cardId: string, rating: ReviewRating) => {
    const now = new Date();
    const next = new Date(now);
    next.setDate(now.getDate() + intervals[rating]);
    progressApi.reviewFlashcard(cardId, rating, next.toISOString());
  };

  const isDue = (cardId: string) => {
    const review = progressApi.progress.flashcards[cardId];
    return !review || new Date(review.nextReviewDate).getTime() <= Date.now();
  };

  return { ...progressApi, reviewCard, isDue };
}
