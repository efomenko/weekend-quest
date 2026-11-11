/** Destination-local calendar date (YYYY-MM-DD), not a UTC timestamp. */
export type LocalDate = string;

/** Destination-local clock time (HH:mm). */
export type LocalTime = string;

export type LocalizedText = { en: string; bg: string };
export type TransportMode = "walking" | "public-transport";
export type PlaceId = string;
/** Interest vocabulary remains a product decision. */
export type InterestId = string;

export interface SourceLink {
  label: string;
  url: string;
}

export type SourceReference =
  | (SourceLink & { status: "verified"; lastCheckedDate: LocalDate })
  | (SourceLink & { status: "unverified"; lastCheckedDate: LocalDate | null })
  | { status: "missing"; label: string; url: null; lastCheckedDate: null };

/** Unverified values remain visible; missing information has no value. */
export type SourcedInformation<T> =
  | { status: "verified"; value: T; source: Extract<SourceReference, { status: "verified" }> }
  | { status: "unverified"; value: T; source: SourceReference }
  | { status: "missing"; value: null; source: SourceReference };

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface TripPoint {
  label: string;
  coordinates: Coordinates;
  placeId?: PlaceId;
}

export interface Trip {
  destination: { name: LocalizedText; timeZone: string };
  date: LocalDate;
  startTime: LocalTime;
  endTime: LocalTime;
  startingPoint: TripPoint;
  /** Omission does not imply a return to the starting point. */
  endingPoint?: TripPoint;
  transportMode: TransportMode;
  adultCount: number;
  /** Ages in whole years, not names, birth dates, or universal age bands. */
  childAgesYears: number[];
  selectedInterests: InterestId[];
  pinnedPlaceIds: PlaceId[];
}

export type Weekday =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export interface OpeningInterval {
  opensAt: LocalTime;
  closesAt: LocalTime;
  /** Explicitly describes overnight intervals without interpreting clock values. */
  closesNextDay: boolean;
}

export type DayOpeningHours =
  | { status: "open"; intervals: OpeningInterval[] }
  | { status: "closed" }
  | { status: "unknown" };

export interface OpeningHours {
  weekly: Record<Weekday, DayOpeningHours>;
  /** A listed date overrides its weekly entry; no entry implies no known exception. */
  dateExceptions: { date: LocalDate; hours: DayOpeningHours }[];
}

export interface Money {
  amount: number;
  /** Venue-listed currency code; no conversion is implied. */
  currency: string;
}

export type AdmissionPrice =
  | { status: "free" }
  | { status: "priced"; money: Money }
  | { status: "unknown" };

export interface VenueAgeGuidance {
  /** Optional inclusive bounds from the venue, not global child/teen cutoffs. */
  minimumAgeYears?: number;
  maximumAgeYears?: number;
  description: LocalizedText;
}

export interface AdmissionOption {
  label: LocalizedText;
  audience: "adult" | "child" | "group" | "other";
  ageGuidance?: VenueAgeGuidance;
  /** Conditions such as discounts or family-ticket eligibility, without calculation rules. */
  conditions?: LocalizedText;
  price: SourcedInformation<AdmissionPrice>;
}

export interface PlaceSuitability {
  explanation: LocalizedText;
  interests: InterestId[];
  ageGuidance: VenueAgeGuidance[];
}

export interface Place {
  id: PlaceId;
  name: LocalizedText;
  description: LocalizedText;
  location: Coordinates;
  visitDurationMinutes: SourcedInformation<number>;
  openingHours: SourcedInformation<OpeningHours>;
  /** Missing price information is explicit rather than an empty price list. */
  prices: SourcedInformation<AdmissionOption[]>;
  suitability: SourcedInformation<PlaceSuitability>;
  /** Kept separate from suitability; no importance score or rating threshold is imposed. */
  importance: SourcedInformation<LocalizedText>;
}

export interface RouteEstimate {
  origin: TripPoint;
  destination: TripPoint;
  mode: TransportMode;
  /** Contains source and last-checked date, or explicitly missing information. */
  durationMinutes: SourcedInformation<number>;
}

export interface ItineraryTiming {
  date: LocalDate;
  startTime: LocalTime;
  endTime: LocalTime;
}

export type Feasibility = "feasible" | "infeasible" | "unknown";

export interface ItineraryWarning {
  message: LocalizedText;
  relatedStopIds: string[];
  relatedPlaceIds: PlaceId[];
}

/** Separate currencies must remain separate; totals do not imply conversion. */
export type CostEstimate =
  | { status: "known"; totals: Money[]; isPartial: false }
  | { status: "partial"; totals: Money[]; isPartial: true }
  | { status: "unknown"; totals: null; isPartial: true };

export interface ItineraryStopDetails {
  id: string;
  timing: ItineraryTiming;
  visitDurationMinutes: number;
  /** Null means no incoming leg, not an unknown travel duration. */
  incomingTravel: RouteEstimate | null;
  groupCost: SourcedInformation<CostEstimate>;
  feasibility: Feasibility;
  warnings: ItineraryWarning[];
}

export type ItineraryStop = ItineraryStopDetails &
  (
    | { kind: "place"; placeId: PlaceId }
    | { kind: "break"; breakType: "meal" | "rest" }
  );

export interface Itinerary {
  trip: Trip;
  stops: ItineraryStop[];
  /** Optional endpoint travel is counted separately from visits. */
  endingTravel: RouteEstimate | null;
  totalVisitDurationMinutes: number;
  totalTravelDurationMinutes: SourcedInformation<number>;
  groupCost: SourcedInformation<CostEstimate>;
  feasibility: Feasibility;
  warnings: ItineraryWarning[];
}