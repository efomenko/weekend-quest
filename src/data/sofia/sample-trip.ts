import type { Trip, TripPoint } from "@/domain/trip-planner";

export const serdicaLargo: TripPoint = {
  label: {
    en: "Serdica Ancient Cultural and Communicative Complex (the Largo)",
    bg: "Античен културно-комуникационен комплекс „Сердика“ (Ларгото)",
  },
  coordinates: { latitude: 42.69745, longitude: 23.321332 },
};

/** Active validation trip approved in issue #16; the 2026-11-21 fixture lives in historical/. */
export const sampleTrip: Trip = {
  destination: { name: { en: "Sofia", bg: "София" }, timeZone: "Europe/Sofia" },
  date: "2027-01-16",
  startTime: "10:00",
  endTime: "16:00",
  startingPoint: serdicaLargo,
  endingPoint: serdicaLargo,
  transportMode: "public-transport",
  adultCount: 2,
  childAgesYears: [8, 12],
  selectedInterests: [],
};
