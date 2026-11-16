import { useState } from "react";
import type { Trip, TripPoint } from "@/domain/trip-planner";
import { findSofiaRoute, getSofiaPlannerData } from "@/services/sofia-planner";

export type PlannerScreen = "setup" | "preview";

export function useSofiaPlanner() {
  const [data] = useState(getSofiaPlannerData);
  const [screen, setScreen] = useState<PlannerScreen>("setup");
  const [trip, setTrip] = useState<Trip>(() => ({
    ...data.sampleTrip,
    childAgesYears: [...data.sampleTrip.childAgesYears],
  }));

  function updateTrip<K extends keyof Trip>(field: K, value: Trip[K]) {
    setTrip((current) => ({ ...current, [field]: value }));
  }

  function updateChildAge(index: number, age: number) {
    setTrip((current) => ({
      ...current,
      childAgesYears: current.childAgesYears.map((currentAge, childIndex) =>
        childIndex === index ? age : currentAge,
      ),
    }));
  }

  function getSelectedRoute(origin: TripPoint, destination: TripPoint) {
    return findSofiaRoute(data.routes, origin, destination, trip.transportMode);
  }

  return {
    screen,
    trip,
    orderedPlaces: data.orderedPlaces,
    updateTrip,
    updateChildAge,
    getSelectedRoute,
    showPreview: () => setScreen("preview"),
    showSetup: () => setScreen("setup"),
  };
}
