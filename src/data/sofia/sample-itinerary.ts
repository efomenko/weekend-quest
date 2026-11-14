import type { PlaceId } from "@/domain/trip-planner";

/**
 * User-proposed stop order for the sample trip; not a scheduled itinerary.
 * Order only: visit times, durations, feasibility, and costs are not decided here.
 * Every leg (Largo → stops → Largo) is represented in routes.ts; missing estimates are explicit.
 */
export const proposedStopOrder: PlaceId[] = [
  "alexander-nevsky-cathedral",
  "muzeiko",
  "national-history-museum",
];
