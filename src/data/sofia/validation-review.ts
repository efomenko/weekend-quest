import type { LocalizedText, SourcedInformation, TransportMode } from "@/domain/trip-planner";
import { sources, VALIDATION_CHECKED_ON } from "./sources";

/** Static evidence notes for issue #16, not scheduling or eligibility rules. */
export const validationReview = {
  date: "2027-01-16",
  historicalFixtureDate: "2026-11-21",
  checkedOn: VALIDATION_CHECKED_ON,
  decisionSource: {
    status: "verified",
    label: "Issue #16 – owner-approved validation date and historical fixture",
    url: "https://github.com/efomenko/weekend-quest/issues/16#issuecomment-7476598118",
    lastCheckedDate: VALIDATION_CHECKED_ON,
  },
} as const;

/** No entry asserts that a venue is confirmed open on 16 January 2027. */
export const venueDateSpecificChecks: Record<string, SourcedInformation<LocalizedText>> = {
  "alexander-nevsky-cathedral": {
    status: "unverified",
    value: {
      en: "Visit Sofia publishes general hours 07:00–17:30, without a weekday breakdown or a 16 January 2027 exception calendar. Opening on that date is not confirmed.",
      bg: "Visit Sofia публикува общо работно време 07:00–17:30, без разбивка по дни или календар с изключения за 16 януари 2027 г. Отварянето на тази дата не е потвърдено.",
    },
    source: sources.alexanderNevskyValidation,
  },
  "borisova-gradina": { status: "missing", value: null, source: sources.borisovaGradinaValidation },
  muzeiko: {
    status: "unverified",
    value: {
      en: "Published weekly hours are Tuesday–Sunday 10:00–18:00, Monday closed. The published holiday list covers 2026 only and is not carried into 2027. Opening and ticket-slot availability on 16 January 2027 are not confirmed.",
      bg: "Публикуваното седмично работно време е вторник–неделя 10:00–18:00, понеделник затворено. Публикуваният празничен списък е само за 2026 г. и не се пренася в 2027 г. Отварянето и свободните часове на 16 януари 2027 г. не са потвърдени.",
    },
    source: sources.muzeikoHoursValidation,
  },
  "earth-and-man-museum": {
    status: "unverified",
    value: {
      en: "Published hours are daily 10:00–18:00 except Christmas, New Year and Easter. The page does not list those closure dates or confirm 16 January 2027; no dates are inferred.",
      bg: "Публикуваното работно време е всеки ден 10:00–18:00, с изключение на Коледа, Нова година и Великден. Страницата не изброява датите и не потвърждава 16 януари 2027 г.; не се извеждат дати.",
    },
    source: sources.earthAndManValidation,
  },
};

/** The range is venue-published; the existing 180-minute midpoint remains unverified. */
export const venueVisitDurationGuidance: Record<string, SourcedInformation<LocalizedText>> = {
  muzeiko: {
    status: "verified",
    value: {
      en: "Muzeiko recommends allowing 2–4 hours. Tickets are valid for the date and time slot on the receipt, with re-entry during that slot. This is not an exact visit duration.",
      bg: "Музейко препоръчва 2–4 часа. Билетите важат за датата и часовия интервал на касовата бележка, с повторно влизане в този интервал. Това не е точна продължителност.",
    },
    source: sources.muzeikoFaqValidation,
  },
};

/** Saved route numbers are reused only as unverified evidence, not January results. */
export const routeValidationNotes: Record<TransportMode, SourcedInformation<LocalizedText>> = {
  "public-transport": {
    status: "unverified",
    value: {
      en: "Saved medians were calculated for 21 November 2026 from the 13 November 2026 GTFS download. They are not calculated or verified for 16 January 2027.",
      bg: "Запазените медиани са изчислени за 21 ноември 2026 г. от GTFS данните, изтеглени на 13 ноември 2026 г. Не са изчислени или проверени за 16 януари 2027 г.",
    },
    source: sources.sofiaGtfs,
  },
  walking: {
    status: "unverified",
    value: {
      en: "Saved walking estimates use the 13 November 2026 OSM footway download and an assumed 4.5 km/h. January conditions and this family's pace are not established.",
      bg: "Запазените пешеходни оценки използват OSM данните от 13 ноември 2026 г. и предполагаеми 4,5 км/ч. Условията през януари и темпото на семейството не са установени.",
    },
    source: sources.osmWalking,
  },
};
