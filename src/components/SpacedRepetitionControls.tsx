"use client";

import type { ReviewRating } from "@/lib/types";

const labels: Array<[ReviewRating, string]> = [["again", "Again"], ["hard", "Hard"], ["good", "Good"], ["easy", "Easy"]];

export function SpacedRepetitionControls({ onReview }: { onReview: (rating: ReviewRating) => void }) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {labels.map(([rating, label]) => (
        <button key={rating} onClick={() => onReview(rating)} className="focus-ring rounded-md border border-slate-200 bg-white px-2 py-3 text-sm font-black hover:bg-rose-50">
          {label}
        </button>
      ))}
    </div>
  );
}
