import { describe, expect, it } from "vitest";
import { isValidChildAge, validateTripSetup } from "@/domain/trip-setup-validation";

describe("Trip setup validation", () => {
  it("rejects end times before or equal to start without modifying inputs", () => {
    for (const endTime of ["09:00", "10:00"]) {
      const trip = { startTime: "10:00", endTime };
      expect(validateTripSetup(trip)).toEqual(["end-time-not-after-start"]);
      expect(trip).toEqual({ startTime: "10:00", endTime });
    }
    expect(validateTripSetup({ startTime: "10:00", endTime: "16:00" })).toEqual([]);
  });

  it("accepts whole child ages 0–17 inclusive and rejects adults or invalid ages", () => {
    for (const age of [0, 8, 11, 12, 17]) expect(isValidChildAge(age)).toBe(true);
    for (const age of [-1, 18, 27, 1.5, NaN]) expect(isValidChildAge(age)).toBe(false);
  });
});
