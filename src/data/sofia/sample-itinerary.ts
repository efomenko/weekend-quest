import type { PlaceId } from "@/domain/trip-planner";

/**
 * Proposed stop order for the sample trip, chosen to keep legs short.
 * Order only: visit times, durations, feasibility, and costs are not decided here.
 * Every leg (Largo → stops → Largo) has an estimate in routes.ts.
 */
export const proposedStopOrder: PlaceId[] = [
  "alexander-nevsky-cathedral",
  "borisova-gradina",
  "muzeiko",
  "earth-and-man-museum",
];
