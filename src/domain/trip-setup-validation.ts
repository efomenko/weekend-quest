import type { Trip } from "./trip-planner";
import { z } from "zod";

const childAgeSchema = z.number().int().min(0).max(17);

/** Group entry only; venue-specific eligibility is not determined here. */
export function isValidChildAge(age: number): boolean {
  return childAgeSchema.safeParse(age).success;
}

export type TripSetupErrorCode = "end-time-not-after-start";

/** Validates setup values without changing them. Times are local "HH:MM" strings. */
export function validateTripSetup(trip: Pick<Trip, "startTime" | "endTime">): TripSetupErrorCode[] {
  const errors: TripSetupErrorCode[] = [];
  if (trip.startTime && trip.endTime && trip.endTime <= trip.startTime) {
    errors.push("end-time-not-after-start");
  }
  return errors;
}
