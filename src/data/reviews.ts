import type { Review } from "@/components/Reviews";

/**
 * REAL customer reviews only.
 *
 * Add an entry here ONLY after the review exists publicly and can be checked
 * by anyone — a WordPress.org review, a Freemius testimonial the customer
 * approved, or a written permission you can produce. Never invent quotes,
 * names or ratings: fabricated testimonials break consumer-protection law in
 * the EU, UK, US and Turkey, and one screenshot from an angry user is enough
 * to destroy the product's credibility.
 *
 * Where to get them:
 *  1. WordPress.org → https://wordpress.org/support/plugin/auto-repai-ai-content-generator/reviews/
 *  2. Ask trial users by email after day 5 of the trial.
 *  3. Freemius Dashboard → Reviews (customers can submit testimonials there).
 *
 * The homepage shows the live WordPress.org rating automatically; this list
 * adds the quotable ones underneath.
 */
export const REVIEWS: Review[] = [];
