import type { Place, RouteEstimate, TransportMode, Trip, TripPoint } from "@/domain/trip-planner";
import { sofiaPlaces } from "@/data/sofia/places";
import { sofiaRoutes } from "@/data/sofia/routes";
import { proposedStopOrder } from "@/data/sofia/sample-itinerary";
import { sampleTrip } from "@/data/sofia/sample-trip";

export interface SofiaPlannerData {
  sampleTrip: Trip;
  orderedPlaces: Place[];
  routes: RouteEstimate[];
}

/** Reads the curated sample without adding timings, totals, or feasibility rules. */
export function getSofiaPlannerData(): SofiaPlannerData {
  const orderedPlaces = proposedStopOrder.map((placeId) => {
    const place = sofiaPlaces.find((candidate) => candidate.id === placeId);
    if (!place) throw new Error(`Unknown place in Sofia sample order: ${placeId}`);
    return place;
  });

  return { sampleTrip, orderedPlaces, routes: sofiaRoutes };
}

function isSamePoint(left: TripPoint, right: TripPoint): boolean {
  if (left.placeId || right.placeId) return left.placeId === right.placeId;
  return (
    left.coordinates.latitude === right.coordinates.latitude &&
    left.coordinates.longitude === right.coordinates.longitude
  );
}

/** Looks up an existing estimate only; it never derives or fills in a route. */
export function findSofiaRoute(
  routes: readonly RouteEstimate[],
  origin: TripPoint,
  destination: TripPoint,
  mode: TransportMode,
): RouteEstimate | undefined {
  return routes.find(
    (route) =>
      route.mode === mode &&
      isSamePoint(route.origin, origin) &&
      isSamePoint(route.destination, destination),
  );
}
