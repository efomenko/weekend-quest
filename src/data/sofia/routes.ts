import type { RouteEstimate, TripPoint } from "@/domain/trip-planner";
import { sofiaPlaces } from "./places";
import { serdicaLargo } from "./sample-trip";
import { noSource, sources } from "./sources";

const placePoint = (id: string): TripPoint => {
  const p = sofiaPlaces.find((place) => place.id === id)!;
  return { label: p.name, coordinates: p.location, placeId: p.id };
};

/**
 * Routes between the Largo and each place, both directions.
 * No duration is verified yet, so every estimate is explicitly missing.
 */
export const sofiaRoutes: RouteEstimate[] = sofiaPlaces.flatMap((place) => {
  const point = placePoint(place.id);
  return [
    [serdicaLargo, point] as const,
    [point, serdicaLargo] as const,
  ].flatMap(([origin, destination]) => [
    {
      origin, destination, mode: "public-transport" as const,
      durationMinutes: { status: "missing" as const, value: null, source: sources.sofiaGtfs },
    },
    {
      origin, destination, mode: "walking" as const,
      durationMinutes: { status: "missing" as const, value: null, source: noSource("No permitted OSM routing source selected") },
    },
  ]);
});
