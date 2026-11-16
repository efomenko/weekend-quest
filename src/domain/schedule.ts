import type {
  DayOpeningHours,
  CostEstimate,
  Feasibility,
  Itinerary,
  ItineraryStop,
  ItineraryTiming,
  ItineraryWarning,
  ItineraryWarningCode,
  Place,
  PlaceId,
  OpeningHours,
  RouteEstimate,
  ScheduleDurationTotal,
  SourcedInformation,
  SourceReference,
  Trip,
  TripPoint,
  Weekday,
} from "./trip-planner";

const missingSource: SourceReference = {
  status: "missing",
  label: "Required schedule information is unavailable",
  url: null,
  lastCheckedDate: null,
};

const missing = <T>(source: SourceReference = missingSource): SourcedInformation<T> => ({
  status: "missing",
  value: null,
  source,
});

const minutes = (time: string): number => {
  const [hours = 0, remainder = 0] = time.split(":").map(Number);
  return hours * 60 + remainder;
};

// UTC is used only for calendar arithmetic, never to interpret Sofia clock times.
function localDate(date: string, dayOffset: number): string {
  const calendar = new Date(`${date}T00:00:00Z`);
  calendar.setUTCDate(calendar.getUTCDate() + dayOffset);
  return calendar.toISOString().slice(0, 10);
}

function clock(value: number): string {
  const withinDay = value % 1440;
  return `${Math.floor(withinDay / 60)
    .toString()
    .padStart(2, "0")}:${(withinDay % 60).toString().padStart(2, "0")}`;
}

function timing(
  date: string,
  start: number | null,
  end: number | null,
  uncertain: boolean,
): ItineraryTiming {
  return {
    date: start === null ? date : localDate(date, Math.floor(start / 1440)),
    startTime: start === null ? null : clock(start),
    endTime: end === null ? null : clock(end),
    endDate: end === null ? null : localDate(date, Math.floor(end / 1440)),
    startStatus: start === null ? "missing" : uncertain ? "unverified" : "verified",
    endStatus: end === null ? "missing" : uncertain ? "unverified" : "verified",
  };
}

function samePoint(left: TripPoint, right: TripPoint): boolean {
  return (
    left.coordinates.latitude === right.coordinates.latitude &&
    left.coordinates.longitude === right.coordinates.longitude &&
    (!(left.placeId && right.placeId) || left.placeId === right.placeId)
  );
}

function routeFor(
  trip: Trip,
  routes: readonly RouteEstimate[],
  origin: TripPoint,
  destination: TripPoint,
): RouteEstimate {
  return (
    routes.find(
      (route) =>
        route.mode === trip.transportMode &&
        samePoint(route.origin, origin) &&
        samePoint(route.destination, destination),
    ) ?? {
      origin,
      destination,
      mode: trip.transportMode,
      durationMinutes: missing<number>(),
    }
  );
}

function duration(fact: SourcedInformation<number>): number | null {
  return fact.value !== null && Number.isFinite(fact.value) && fact.value >= 0 ? fact.value : null;
}

function total(facts: SourcedInformation<number>[]): ScheduleDurationTotal {
  const values = facts.map(duration);
  const unavailable = values.some((value) => value === null);
  return {
    status: unavailable
      ? "missing"
      : facts.some((fact) => fact.status !== "verified")
        ? "unverified"
        : "verified",
    value: unavailable ? null : values.reduce<number>((sum, value) => sum + (value ?? 0), 0),
    sources: facts.map((fact) => fact.source),
  };
}

function dayHours(place: Place, date: string): DayOpeningHours | undefined {
  const hours = place.openingHours.value;
  if (!hours) return undefined;
  const days: Weekday[] = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
  ];
  const weekday = days[new Date(`${date}T00:00:00Z`).getUTCDay()];
  return (
    hours.dateExceptions.find((exception) => exception.date === date)?.hours ??
    (weekday ? hours.weekly[weekday] : undefined)
  );
}

/**
 * Pure, sequential proposal. Call with the curated trip, frozen IDs, places and routes.
 * No source imports, I/O, ticket eligibility inference, waiting, reordering or skipped visits.
 * Opening windows are checked, not used to invent a replacement visit duration.
 */
export function proposeSchedule(
  trip: Trip,
  stopOrder: readonly PlaceId[],
  places: readonly Place[],
  routes: readonly RouteEstimate[],
): Itinerary {
  const warnings: ItineraryWarning[] = [];
  const stops: ItineraryStop[] = [];
  const travelFacts: SourcedInformation<number>[] = [];
  const visitFacts: SourcedInformation<number>[] = [];
  let cursor: number | null = minutes(trip.startTime);
  let origin = trip.startingPoint;
  let uncertain = false;
  let conflict = false;

  const warn = (
    code: ItineraryWarningCode,
    en: string,
    bg: string,
    stopId?: string,
    placeId?: string,
  ) => {
    const warning: ItineraryWarning = {
      code,
      message: { en, bg },
      relatedStopIds: stopId ? [stopId] : [],
      relatedPlaceIds: placeId ? [placeId] : [],
    };
    warnings.push(warning);
    return warning;
  };

  for (const [index, placeId] of stopOrder.entries()) {
    const id = `stop-${index + 1}-${placeId}`;
    const before = warnings.length;
    const place = places.find((candidate) => candidate.id === placeId);
    if (!place) throw new Error(`Unknown place in schedule order: ${placeId}`);
    const destination: TripPoint = {
      label: place.name,
      coordinates: place.location,
      placeId,
    };
    const incomingTravel = routeFor(trip, routes, origin, destination);
    travelFacts.push(incomingTravel.durationMinutes);
    const travel = duration(incomingTravel.durationMinutes);
    if (travel === null)
      warn(
        "missing-information",
        "Travel duration is missing; arrival and later times are unknown.",
        "Липсва време за пътуване; пристигането и следващите часове са неизвестни.",
        id,
        placeId,
      );
    else if (incomingTravel.durationMinutes.status !== "verified")
      warn(
        "unverified-information",
        "Travel time is an unverified estimate, not a confirmed journey time.",
        "Времето за пътуване е непотвърдена оценка, не потвърдено време.",
        id,
        placeId,
      );
    uncertain ||= incomingTravel.durationMinutes.status !== "verified" || travel === null;
    const arrival: number | null = cursor === null || travel === null ? null : cursor + travel;
    const visitDuration = place?.visitDurationMinutes ?? missing<number>();
    const visit = duration(visitDuration);
    visitFacts.push(visitDuration);
    if (visit === null)
      warn(
        "missing-information",
        "Visit duration is missing; departure and all dependent times remain unknown.",
        "Липсва продължителност на посещението; тръгването и зависимите часове остават неизвестни.",
        id,
        placeId,
      );
    else if (visitDuration.status !== "verified")
      warn(
        "unverified-information",
        "Visit duration is unverified; any resulting times are provisional.",
        "Продължителността е непотвърдена; получените часове са предварителни.",
        id,
        placeId,
      );
    const departure: number | null = arrival === null || visit === null ? null : arrival + visit;
    const arrivalUncertain = uncertain;
    uncertain ||= visitDuration.status !== "verified" || visit === null;
    const stopTiming = timing(trip.date, arrival, departure, uncertain);
    stopTiming.startStatus =
      arrival === null ? "missing" : arrivalUncertain ? "unverified" : "verified";
    const openingHours: SourcedInformation<OpeningHours> = place.openingHours;
    const hours = place ? dayHours(place, stopTiming.date) : undefined;
    let stopConflict = false;
    if (!hours || hours.status === "unknown") {
      uncertain = true;
      warn(
        "missing-information",
        "Opening hours are unknown; the place may be closed.",
        "Работното време е неизвестно; мястото може да е затворено.",
        id,
        placeId,
      );
    } else {
      if (openingHours.status !== "verified") {
        uncertain = true;
        warn(
          "unverified-information",
          "Opening hours are unverified; the place may be closed.",
          "Работното време е непотвърдено; мястото може да е затворено.",
          id,
          placeId,
        );
      }
      const start = arrival === null ? null : arrival % 1440;
      const end =
        departure === null || arrival === null
          ? null
          : departure - Math.floor(arrival / 1440) * 1440;
      stopConflict =
        hours.status === "closed" ||
        (start !== null &&
          hours.status === "open" &&
          !hours.intervals.some(
            (interval) =>
              start >= minutes(interval.opensAt) &&
              (end ?? start) <= minutes(interval.closesAt) + (interval.closesNextDay ? 1440 : 0) &&
              start < minutes(interval.closesAt) + (interval.closesNextDay ? 1440 : 0),
          ));
      if (stopConflict)
        warn(
          "opening-hours-conflict",
          "The proposed visit conflicts with listed opening hours; the place may be closed. No stop was skipped.",
          "Предложеното посещение противоречи на работното време; мястото може да е затворено. Няма пропусната спирка.",
          id,
          placeId,
        );
      else if (arrival === null || departure === null)
        warn(
          "missing-information",
          "Unknown visit times prevent checking the complete visit against opening hours.",
          "Неизвестните часове не позволяват проверка на цялото посещение спрямо работното време.",
          id,
          placeId,
        );
    }
    conflict ||= stopConflict;
    if (departure !== null && departure > minutes(trip.endTime)) {
      conflict = true;
      warn(
        "time-window-exceeded",
        "The proposed departure is beyond the trip time window; uncertain inputs do not confirm infeasibility.",
        "Предложеното тръгване е извън времевия прозорец; несигурните данни не потвърждават невъзможност.",
        id,
        placeId,
      );
    }
    // No ticket-selection rules are approved: preserve categories, never infer a group total.
    const groupCost = missing<CostEstimate>(place.prices.source);
    warn(
      "missing-information",
      "Group admission cost is unknown; missing prices and unconfirmed eligibility are not free admission.",
      "Цената за групата е неизвестна; липсващи цени и непотвърдени условия не означават безплатен вход.",
      id,
      placeId,
    );
    stops.push({
      id,
      placeId,
      timing: stopTiming,
      visitDurationMinutes: visitDuration,
      openingHours,
      incomingTravel,
      groupCost,
      feasibility: uncertain ? "unknown" : stopConflict ? "infeasible" : "feasible",
      warnings: warnings.slice(before),
    });
    cursor = departure;
    origin = destination;
  }

  const endingTravel = trip.endingPoint ? routeFor(trip, routes, origin, trip.endingPoint) : null;
  const endingStart = cursor;
  if (endingTravel) {
    travelFacts.push(endingTravel.durationMinutes);
    const value = duration(endingTravel.durationMinutes);
    if (value === null)
      warn(
        "missing-information",
        "Return travel duration is missing; the return time is unknown.",
        "Липсва продължителност на връщането; часът на връщане е неизвестен.",
      );
    else if (endingTravel.durationMinutes.status !== "verified")
      warn(
        "unverified-information",
        "Return travel time is an unverified estimate.",
        "Времето за връщане е непотвърдена оценка.",
      );
    uncertain ||= value === null || endingTravel.durationMinutes.status !== "verified";
    cursor = cursor === null || value === null ? null : cursor + value;
  }
  if (cursor === null) {
    uncertain = true;
    warn(
      "missing-information",
      "The final time is unknown; fitting the trip window cannot be confirmed.",
      "Крайният час е неизвестен; спазването на времевия прозорец не може да се потвърди.",
    );
  } else if (cursor > minutes(trip.endTime)) {
    conflict = true;
    warn(
      "time-window-exceeded",
      "The proposed final time exceeds the trip window; estimates remain provisional.",
      "Предложеният краен час надвишава времевия прозорец; оценките остават предварителни.",
    );
  }
  const feasibility: Feasibility = uncertain ? "unknown" : conflict ? "infeasible" : "feasible";
  return {
    trip,
    stops,
    endingTravel,
    endingTiming: timing(trip.date, endingStart, cursor, uncertain),
    totalVisitDurationMinutes: total(visitFacts),
    totalTravelDurationMinutes: total(travelFacts),
    groupCost: missing(),
    feasibility,
    warnings,
  };
}
