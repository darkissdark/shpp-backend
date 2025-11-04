import { RATING_KEYS } from '../constants/product.js';

/**
 * Computes the average rating from an array of partial rating objects.
 * - Ignores missing or non-numeric values
 * - Returns 0 if no valid ratings
 *
 * @param {Array<Record<string, number>>} ratingObjects
 * @returns {number}
 */
export function computeAverageRating(ratingObjects = []) {
  if (!Array.isArray(ratingObjects) || ratingObjects.length === 0) return 0;

  const { sum, count } = ratingObjects.reduce(
    (acc, rating) => {
      if (!rating || typeof rating !== 'object') return acc;

      for (const key of RATING_KEYS) {
        const value = rating[key];
        if (typeof value === 'number' && Number.isFinite(value)) {
          acc.sum += value;
          acc.count++;
        }
      }
      return acc;
    },
    { sum: 0, count: 0 }
  );

  if (count === 0) return 0;
  return Number((sum / count).toFixed(2));
}
