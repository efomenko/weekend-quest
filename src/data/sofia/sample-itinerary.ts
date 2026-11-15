import type { PlaceId } from "@/domain/trip-planner";

/**
 * Frozen sample stop order restored from d92a49b; not a scheduled itinerary.
 * Order only: visit times, durations, feasibility, and costs are not decided here.
 * Every leg (Largo → stops → Largo) has both sourced, unverified estimates in routes.ts.
 * Boyana Church and National History Museum remain curated but outside this order.
 */
export const proposedStopOrder: PlaceId[] = [
  "alexander-nevsky-cathedral",
  "borisova-gradina",
  "muzeiko",
  "earth-and-man-museum",
];
