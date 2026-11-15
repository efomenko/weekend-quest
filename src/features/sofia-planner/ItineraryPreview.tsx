import { Fragment } from "react";
import {
  ArrowLeft,
  BusFront,
  CircleAlert,
  Clock3,
  Footprints,
  MapPin,
  UsersRound,
} from "lucide-react";
import type { Place, RouteEstimate, Trip, TripPoint } from "@/domain/trip-planner";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SourceDetails } from "./SourceDetails";

interface ItineraryPreviewProps {
  trip: Trip;
  orderedPlaces: Place[];
  getSelectedRoute: (origin: TripPoint, destination: TripPoint) => RouteEstimate | undefined;
  onEditSetup: () => void;
}

const tripDateFormatter = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function toTripPoint(place: Place): TripPoint {
  return { label: place.name, coordinates: place.location, placeId: place.id };
}

function TravelLeg({
  origin,
  destination,
  mode,
  route,
}: {
  origin: TripPoint;
  destination: TripPoint;
  mode: Trip["transportMode"];
  route: RouteEstimate | undefined;
}) {
  const ModeIcon = mode === "walking" ? Footprints : BusFront;
  const duration = route?.durationMinutes;

  return (
    <div className="ml-4 border-l border-dashed border-primary/40 py-3 pl-5 md:ml-5 md:pl-7">
      <div className="rounded-lg border bg-background p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-2 text-sm font-medium">
            <ModeIcon className="size-4 text-primary" aria-hidden="true" />
            {mode === "walking" ? "Walking" : "Public transport"}
          </p>
          {duration?.status === "unverified" || duration?.status === "verified" ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display text-lg font-semibold">{duration.value} min</span>
              <Badge variant={duration.status === "unverified" ? "outline" : "secondary"}>
                {duration.status === "unverified" ? "Unverified estimate" : "Verified"}
              </Badge>
            </div>
          ) : (
            <Badge variant="outline">Estimate missing</Badge>
          )}
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {origin.label.en} → {destination.label.en}
        </p>
        {duration && (
          <div className="mt-3">
            <SourceDetails source={duration.source} />
          </div>
        )}
      </div>
    </div>
  );
}

function JourneyPoint({
  point,
  place,
  stopNumber,
}: {
  point: TripPoint;
  place: Place | undefined;
  stopNumber: number | undefined;
}) {
  return (
    <Card className="shadow-sm">
      <CardHeader className="p-4 pb-2 md:p-5 md:pb-2">
        <div className="flex items-start gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground">
            {stopNumber ?? <MapPin className="size-4" aria-hidden="true" />}
          </span>
          <div className="min-w-0 space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {place
                ? `Stop ${stopNumber}`
                : stopNumber === undefined && point.placeId
                  ? "Stop"
                  : "Largo endpoint"}
            </p>
            <CardTitle className="font-display text-lg leading-snug md:text-xl">
              {point.label.en}
            </CardTitle>
            <CardDescription lang="bg" className="leading-relaxed">
              {point.label.bg}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      {place && (
        <CardContent className="space-y-3 p-4 pt-2 md:p-5 md:pt-2">
          <p className="text-sm text-muted-foreground">{place.description.en}</p>
          <div className="rounded-lg bg-secondary/60 p-3">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium">Visit duration</span>
              {place.visitDurationMinutes.status === "missing" ? (
                <Badge variant="outline">Missing</Badge>
              ) : (
                <>
                  <span className="text-sm">{place.visitDurationMinutes.value} min</span>
                  {place.visitDurationMinutes.status === "unverified" && (
                    <Badge variant="outline">Unverified</Badge>
                  )}
                </>
              )}
            </div>
            <SourceDetails source={place.visitDurationMinutes.source} />
          </div>
        </CardContent>
      )}
    </Card>
  );
}

export function ItineraryPreview({
  trip,
  orderedPlaces,
  getSelectedRoute,
  onEditSetup,
}: ItineraryPreviewProps) {
  const journeyPoints = [
    trip.startingPoint,
    ...orderedPlaces.map(toTripPoint),
    ...(trip.endingPoint ? [trip.endingPoint] : []),
  ];
  const ModeIcon = trip.transportMode === "walking" ? Footprints : BusFront;

  return (
    <div>
      <div className="mb-6 space-y-4 md:mb-8">
        <Button type="button" variant="ghost" size="sm" onClick={onEditSetup} className="-ml-3">
          <ArrowLeft aria-hidden="true" /> Edit trip setup
        </Button>
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Itinerary preview · Step 2 of 2
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Your Sofia route
          </h1>
          <p className="max-w-2xl text-muted-foreground md:text-lg">
            The frozen sample order, with the available{" "}
            {trip.transportMode === "walking" ? "walking" : "public transport"} estimates.
          </p>
        </div>
        <Alert className="border-primary/30 bg-card">
          <CircleAlert aria-hidden="true" />
          <AlertTitle>Route preview, not a schedule</AlertTitle>
          <AlertDescription>
            Visit durations and other planning facts are incomplete. This preview does not check or
            claim that the route fits {trip.startTime}–{trip.endTime}.
          </AlertDescription>
        </Alert>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-8">
        <aside className="lg:sticky lg:top-20">
          <Card className="shadow-sm">
            <CardHeader className="p-5 pb-3">
              <CardTitle className="font-display text-lg">Trip details</CardTitle>
              <CardDescription>Your saved setup values</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 p-5 pt-2 text-sm">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Date
                </p>
                <p className="mt-1 font-medium">
                  {tripDateFormatter.format(new Date(`${trip.date}T12:00:00Z`))}
                </p>
              </div>
              <div className="flex items-start gap-2">
                <Clock3 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-medium">
                    {trip.startTime}–{trip.endTime}
                  </p>
                  <p className="text-xs text-muted-foreground">Europe/Sofia</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <UsersRound className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <p>
                  {trip.adultCount} adults · children aged {trip.childAgesYears.join(" and ")}
                </p>
              </div>
              <div className="flex items-start gap-2">
                <ModeIcon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <p>{trip.transportMode === "walking" ? "Walking" : "Public transport"}</p>
              </div>
            </CardContent>
          </Card>
        </aside>

        <section aria-labelledby="sample-order-heading">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 id="sample-order-heading" className="font-display text-2xl font-semibold">
                Frozen sample order
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Four stops, starting and ending at the Largo.
              </p>
            </div>
            <Badge variant="secondary">No visit times assigned</Badge>
          </div>

          <div>
            {journeyPoints.map((point, index) => {
              const previousPoint = index > 0 ? journeyPoints[index - 1] : undefined;
              const place = point.placeId
                ? orderedPlaces.find((candidate) => candidate.id === point.placeId)
                : undefined;
              const stopNumber = place
                ? orderedPlaces.findIndex((candidate) => candidate.id === place.id) + 1
                : undefined;

              return (
                <Fragment key={`${point.placeId ?? "largo"}-${index}`}>
                  {previousPoint && (
                    <TravelLeg
                      origin={previousPoint}
                      destination={point}
                      mode={trip.transportMode}
                      route={getSelectedRoute(previousPoint, point)}
                    />
                  )}
                  <JourneyPoint point={point} place={place} stopNumber={stopNumber} />
                </Fragment>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
