import type { Trip } from "./trip-planner";

export type TripSetupErrorCode = "end-time-not-after-start";

/** Validates setup values without changing them. Times are local "HH:MM" strings. */
export function validateTripSetup(trip: Pick<Trip, "startTime" | "endTime">): TripSetupErrorCode[] {
  const errors: TripSetupErrorCode[] = [];
  if (trip.startTime && trip.endTime && trip.endTime <= trip.startTime) {
    errors.push("end-time-not-after-start");
  }
  return errors;
}
