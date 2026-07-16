/**
 * DEVELOPER NOTE — customer reviews
 * ----------------------------------------------------------------------
 * No approved customer reviews have been supplied. Do not invent reviews.
 * Once the business owner approves specific Google or Facebook reviews for
 * reuse on the website, add them to `reviews` below in this exact shape.
 * The Reviews section automatically switches from its "coming soon" state
 * to displaying real reviews once this array is non-empty. Only use
 * reviews the reviewer/platform has given permission to reproduce.
 * ----------------------------------------------------------------------
 */

export type Review = {
  id: string;
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  source: "Google" | "Facebook";
  /** ISO date string, e.g. "2026-03-14" */
  date: string;
};

export const reviews: Review[] = [];
