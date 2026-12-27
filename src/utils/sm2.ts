import { FlashcardProgress } from '../types/course';

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * SM-2 Spaced Repetition implementation.
 * rating: 1 = Errei (Again), 2 = Difícil (Hard), 3 = Bom (Good), 4 = Fácil (Easy)
 */
export function rateFlashcardSM2(
  cardId: string,
  prev: FlashcardProgress | undefined,
  rating: 1 | 2 | 3 | 4
): FlashcardProgress {
  const now = Date.now();
  let repetitions = prev?.repetitions ?? 0;
  let intervalDays = prev?.intervalDays ?? 0;
  let easeFactor = prev?.easeFactor ?? 2.5;

  // Map 1..4 to SM-2 quality 1..5
  const q = rating === 1 ? 1 : rating === 2 ? 3 : rating === 3 ? 4 : 5;

  if (rating === 1) {
    repetitions = 0;
    intervalDays = 0; // review again in ~1 minute
    easeFactor = Math.max(1.3, easeFactor - 0.2);
    return {
      cardId,
      repetitions,
      intervalDays,
      easeFactor: Number(easeFactor.toFixed(2)),
      nextReviewAt: now + 60 * 1000,
      lastRating: rating,
    };
  }

  if (repetitions === 0) {
    intervalDays = rating === 2 ? 1 : rating === 3 ? 2 : 4;
  } else if (repetitions === 1) {
    intervalDays = rating === 2 ? 3 : rating === 3 ? 6 : 10;
  } else {
    const mult = rating === 2 ? 1.2 : rating === 4 ? easeFactor * 1.3 : easeFactor;
    intervalDays = Math.max(1, Math.round(intervalDays * mult));
  }

  repetitions += 1;
  easeFactor = Math.max(
    1.3,
    easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
  );

  return {
    cardId,
    repetitions,
    intervalDays,
    easeFactor: Number(easeFactor.toFixed(2)),
    nextReviewAt: now + intervalDays * DAY_MS,
    lastRating: rating,
  };
}

export function formatNextIntervalPreview(
  prev: FlashcardProgress | undefined,
  rating: 1 | 2 | 3 | 4
): string {
  const sim = rateFlashcardSM2('preview', prev, rating);
  if (sim.intervalDays === 0) return '1 min';
  if (sim.intervalDays === 1) return '1 dia';
  return `${sim.intervalDays} dias`;
}
