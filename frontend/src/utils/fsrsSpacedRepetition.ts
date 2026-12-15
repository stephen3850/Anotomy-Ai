import { Flashcard } from '../types';

export type Rating = 'Again' | 'Hard' | 'Good' | 'Easy';

export interface FSRSState {
  stability: number;
  difficulty: number;
  elapsedDays: number;
  scheduledDays: number;
  reps: number;
  lapses: number;
  state: 'New' | 'Learning' | 'Review' | 'Relearning';
  lastReview?: string;
  nextReview?: string;
}

const DEFAULT_FSRS_STATE: FSRSState = {
  stability: 1.0,
  difficulty: 5.0,
  elapsedDays: 0,
  scheduledDays: 1,
  reps: 0,
  lapses: 0,
  state: 'New',
};

/**
 * Calculates updated FSRS state given previous state and user rating.
 */
export function calculateFSRSUpdate(currentState?: FSRSState, rating: Rating = 'Good'): FSRSState {
  const state = currentState || { ...DEFAULT_FSRS_STATE };
  const now = new Date();

  let { stability, difficulty, reps, lapses } = state;

  // Rating mapping: Again=1, Hard=2, Good=3, Easy=4
  const ratingValue = rating === 'Again' ? 1 : rating === 'Hard' ? 2 : rating === 'Good' ? 3 : 4;

  // Update Difficulty (D)
  // D_new = clip(D - 0.8 + (3 - R) * 0.5, 1, 10)
  difficulty = Math.min(10, Math.max(1, difficulty - 0.8 + (3 - ratingValue) * 0.5));

  let scheduledDays = 1;
  let nextState: 'New' | 'Learning' | 'Review' | 'Relearning' = 'Review';

  if (rating === 'Again') {
    lapses += 1;
    reps = 0;
    stability = Math.max(0.5, stability * 0.5);
    scheduledDays = 1; // Repeat tomorrow
    nextState = 'Relearning';
  } else if (rating === 'Hard') {
    reps += 1;
    stability = stability * 1.2;
    scheduledDays = Math.max(1, Math.round(stability * 1.2));
  } else if (rating === 'Good') {
    reps += 1;
    stability = stability * 2.2;
    scheduledDays = Math.max(2, Math.round(stability * 2.5));
  } else {
    // Easy
    reps += 1;
    stability = stability * 3.5;
    scheduledDays = Math.max(4, Math.round(stability * 4.0));
  }

  const nextReviewDate = new Date(now.getTime() + scheduledDays * 24 * 60 * 60 * 1000);

  return {
    stability: Number(stability.toFixed(2)),
    difficulty: Number(difficulty.toFixed(2)),
    elapsedDays: 0,
    scheduledDays,
    reps,
    lapses,
    state: nextState,
    lastReview: now.toISOString(),
    nextReview: nextReviewDate.toISOString(),
  };
}

/**
 * Helper to update flashcard's FSRS attributes directly
 */
export function updateCardWithFSRS(card: Flashcard, rating: Rating): Flashcard {
  const newFsrs = calculateFSRSUpdate(card.fsrsState, rating);
  return {
    ...card,
    fsrsState: newFsrs,
    updatedAt: new Date().toISOString(),
  };
}
