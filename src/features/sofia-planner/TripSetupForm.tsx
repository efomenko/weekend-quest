import { useState, type FormEvent } from "react";
import { isValidChildAge, validateTripSetup } from "@/domain/trip-setup-validation";
import {
  ArrowRight,
  BusFront,
  CalendarDays,
  Clock3,
  Footprints,
  MapPin,
  UsersRound,
} from "lucide-react";
import type { TransportMode, Trip } from "@/domain/trip-planner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

interface TripSetupFormProps {
  trip: Trip;
  updateTrip: <K extends keyof Trip>(field: K, value: Trip[K]) => void;
  updateChildAge: (index: number, age: number) => void;
  onContinue: () => void;
}

export function TripSetupForm({
  trip,
  updateTrip,
  updateChildAge,
  onContinue,
}: TripSetupFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const endTimeInvalid = validateTripSetup(trip).includes("end-time-not-after-start");
  const showEndTimeError = submitted && endTimeInvalid;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (endTimeInvalid) {
      document.getElementById("end-time")?.focus();
      return;
    }
    const invalidChildIndex = trip.childAgesYears.findIndex((age) => !isValidChildAge(age));
    if (invalidChildIndex >= 0) {
      document.getElementById(`child-age-${invalidChildIndex}`)?.focus();
      return;
    }
    onContinue();
  }

  function selectTransportMode(value: string) {
    if (value === "walking" || value === "public-transport") {
      updateTrip("transportMode", value satisfies TransportMode);
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 space-y-3 md:mb-8">
        <Badge variant="outline" className="bg-card">
          Sofia · UI preview
        </Badge>
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          Trip setup · Step 1 of 2
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
          Plan a family day in Sofia
        </h1>
        <p className="max-w-2xl text-muted-foreground md:text-lg">
          Explore the frozen sample route with your own day, times, group, and preferred way to get
          around.
        </p>
      </div>

      <Card className="overflow-hidden shadow-sm">
        <form onSubmit={handleSubmit}>
          <CardHeader className="border-b bg-card p-5 md:p-6">
            <CardTitle className="font-display text-xl">Your trip</CardTitle>
            <CardDescription>The approved sample values are ready to edit.</CardDescription>
          </CardHeader>

          <CardContent className="space-y-7 p-5 md:p-6">
            <section aria-labelledby="day-time-heading" className="space-y-4">
              <div className="flex items-center gap-2">
                <CalendarDays className="size-4 text-primary" aria-hidden="true" />
                <h2 id="day-time-heading" className="font-display text-lg font-semibold">
                  Day and time
                </h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="trip-date">Date</Label>
                  <Input
                    id="trip-date"
                    type="date"
                    required
                    value={trip.date}
                    onChange={(event) => updateTrip("date", event.target.value)}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="start-time">Start time</Label>
                  <Input
                    id="start-time"
                    type="time"
                    required
                    value={trip.startTime}
                    onChange={(event) => updateTrip("startTime", event.target.value)}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="end-time">End time</Label>
                  <Input
                    id="end-time"
                    type="time"
                    required
                    value={trip.endTime}
                    onChange={(event) => updateTrip("endTime", event.target.value)}
                    aria-invalid={showEndTimeError || undefined}
                    aria-describedby={showEndTimeError ? "end-time-error" : undefined}
                    className="h-11"
                  />
                  {showEndTimeError && (
                    <p
                      id="end-time-error"
                      role="alert"
                      className="text-sm font-medium text-destructive"
                    >
                      End time must be later than the start time.
                    </p>
                  )}
                </div>
              </div>
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock3 className="size-3.5" aria-hidden="true" /> Local time: Europe/Sofia
              </p>
            </section>

            <section aria-labelledby="locations-heading" className="space-y-4">
              <div className="flex items-center gap-2">
                <MapPin className="size-4 text-primary" aria-hidden="true" />
                <h2 id="locations-heading" className="font-display text-lg font-semibold">
                  Start and finish
                </h2>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {[
                  { label: "Start", point: trip.startingPoint },
                  { label: "End", point: trip.endingPoint },
                ].map(({ label, point }) => (
                  <div key={label} className="rounded-lg border bg-secondary/50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {label}
                    </p>
                    {point ? (
                      <>
                        <p className="mt-2 text-sm font-medium">{point.label.en}</p>
                        <p lang="bg" className="mt-1 text-sm text-muted-foreground">
                          {point.label.bg}
                        </p>
                      </>
                    ) : (
                      <p className="mt-2 text-sm text-muted-foreground">End point missing</p>
                    )}
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                This preview keeps the approved Largo start and end points.
              </p>
            </section>

            <section aria-labelledby="travellers-heading" className="space-y-4">
              <div className="flex items-center gap-2">
                <UsersRound className="size-4 text-primary" aria-hidden="true" />
                <h2 id="travellers-heading" className="font-display text-lg font-semibold">
                  Travellers
                </h2>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                <div className="col-span-2 space-y-2 sm:col-span-1">
                  <Label htmlFor="adult-count">Adults</Label>
                  <Input
                    id="adult-count"
                    type="number"
                    min="1"
                    step="1"
                    required
                    value={trip.adultCount || ""}
                    onChange={(event) => updateTrip("adultCount", Number(event.target.value))}
                    className="h-11"
                  />
                </div>
                {trip.childAgesYears.map((age, index) => (
                  <div key={index} className="space-y-2">
                    <Label htmlFor={`child-age-${index}`}>Child {index + 1} age</Label>
                    <Input
                      id={`child-age-${index}`}
                      type="number"
                      min="0"
                      max="17"
                      step="1"
                      required
                      value={Number.isNaN(age) ? "" : age}
                      onChange={(event) => updateChildAge(index, event.target.valueAsNumber)}
                      onInvalid={() => setSubmitted(true)}
                      aria-invalid={(submitted && !isValidChildAge(age)) || undefined}
                      aria-describedby={`child-age-help${submitted && !isValidChildAge(age) ? ` child-age-error-${index}` : ""}`}
                      className="h-11"
                    />
                    {submitted && !isValidChildAge(age) && (
                      <p
                        id={`child-age-error-${index}`}
                        role="alert"
                        className="text-sm text-destructive"
                      >
                        Enter a whole age from 0 to 17. People aged 18 or older belong in Adults.
                      </p>
                    )}
                  </div>
                ))}
              </div>
              <p id="child-age-help" className="text-sm text-muted-foreground">
                Child ages: 0–17 inclusive. Enter people aged 18 or older as adults. Each venue’s
                published rules determine ticket and activity eligibility.
              </p>
            </section>

            <section aria-labelledby="transport-heading" className="space-y-4">
              <h2 id="transport-heading" className="font-display text-lg font-semibold">
                How would you like to travel?
              </h2>
              <RadioGroup
                value={trip.transportMode}
                onValueChange={selectTransportMode}
                className="grid gap-3 sm:grid-cols-2"
                aria-label="Transport mode"
              >
                <Label
                  htmlFor="transport-public"
                  className={cn(
                    "flex min-h-24 cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors hover:bg-accent/60",
                    trip.transportMode === "public-transport" && "border-primary bg-accent",
                  )}
                >
                  <RadioGroupItem id="transport-public" value="public-transport" className="mt-1" />
                  <span className="space-y-1">
                    <span className="flex items-center gap-2 font-medium">
                      <BusFront className="size-4 text-primary" aria-hidden="true" /> Public
                      transport
                    </span>
                    <span className="block text-sm font-normal text-muted-foreground">
                      Show the curated transit estimates.
                    </span>
                  </span>
                </Label>
                <Label
                  htmlFor="transport-walking"
                  className={cn(
                    "flex min-h-24 cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors hover:bg-accent/60",
                    trip.transportMode === "walking" && "border-primary bg-accent",
                  )}
                >
                  <RadioGroupItem id="transport-walking" value="walking" className="mt-1" />
                  <span className="space-y-1">
                    <span className="flex items-center gap-2 font-medium">
                      <Footprints className="size-4 text-primary" aria-hidden="true" /> Walking
                    </span>
                    <span className="block text-sm font-normal text-muted-foreground">
                      Show the curated walking estimates.
                    </span>
                  </span>
                </Label>
              </RadioGroup>
            </section>
          </CardContent>

          <CardFooter className="flex-col items-stretch gap-3 border-t bg-secondary/30 p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
            <p className="text-xs text-muted-foreground">
              Your entries stay here when you return from the preview.
            </p>
            <Button type="submit" size="lg" className="h-11 w-full sm:w-auto">
              Continue to itinerary <ArrowRight aria-hidden="true" />
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
