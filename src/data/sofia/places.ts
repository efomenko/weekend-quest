import type {
  DayOpeningHours,
  OpeningHours,
  Place,
  SourcedInformation,
  SourceReference,
} from "@/domain/trip-planner";
import { noSource, sources } from "./sources";

type VerifiedSource = Extract<SourceReference, { status: "verified" }>;

const open = (opensAt: string, closesAt: string): DayOpeningHours => ({
  status: "open",
  intervals: [{ opensAt, closesAt, closesNextDay: false }],
});

const everyDay = (day: DayOpeningHours): OpeningHours => ({
  weekly: {
    monday: day, tuesday: day, wednesday: day, thursday: day,
    friday: day, saturday: day, sunday: day,
  },
  dateExceptions: [],
});

const verified = <T,>(value: T, source: VerifiedSource): SourcedInformation<T> => ({
  status: "verified",
  value,
  source,
});

const missing = (source: SourceReference): SourcedInformation<never> => ({
  status: "missing",
  value: null,
  source,
});

const noRating = missing(noSource("No permitted rating source selected"));

export const alexanderNevskyCathedral: Place = {
  id: "alexander-nevsky-cathedral",
  name: { en: "St. Alexander Nevsky Cathedral", bg: "Катедрален храм „Св. Александър Невски“" },
  description: {
    en: "Sofia's large Orthodox cathedral with gilded domes, at the heart of the city centre.",
    bg: "Голямата православна катедрала на София със златни куполи в центъра на града.",
  },
  address: { en: "Alexander Nevsky Square, Sofia", bg: "пл. „Св. Александър Невски“, София" },
  location: { latitude: 42.695806, longitude: 23.332798 },
  visitDurationMinutes: missing(sources.alexanderNevsky),
  openingHours: verified(everyDay(open("07:00", "17:30")), sources.alexanderNevsky),
  prices: missing(sources.alexanderNevsky),
  suitability: missing(sources.alexanderNevsky),
  importance: {
    status: "unverified",
    value: {
      rationale: {
        en: "One of Sofia's best-known landmarks and a symbol of the city.",
        bg: "Една от най-известните забележителности и символ на София.",
      },
      signals: ["well-known-landmark", "historically-significant"],
    },
    source: sources.alexanderNevsky,
  },
  rating: noRating,
};

export const earthAndManMuseum: Place = {
  id: "earth-and-man-museum",
  name: { en: "Earth and Man National Museum", bg: "Национален музей „Земята и хората“" },
  description: {
    en: "A mineral and geology museum with large crystal collections.",
    bg: "Музей на минералите и геологията с големи колекции от кристали.",
  },
  address: { en: "4 Cherni Vrah Blvd, Sofia", bg: "бул. „Черни връх“ 4, София" },
  location: { latitude: 42.680157, longitude: 23.3208446 },
  visitDurationMinutes: missing(sources.earthAndMan),
  // Closed on official holidays; 2026-11-21 has no known holiday exception.
  openingHours: verified(everyDay(open("10:00", "18:00")), sources.earthAndMan),
  prices: verified(
    [
      {
        label: { en: "Family ticket", bg: "Семеен билет" },
        audience: "group",
        conditions: {
          en: "Listed for parents with children; eligibility for this group is not yet confirmed.",
          bg: "Посочен за родители с деца; приложимостта за тази група още не е потвърдена.",
        },
        price: verified({ status: "priced", money: { amount: 7.6, currency: "EUR" } }, sources.earthAndMan),
      },
    ],
    sources.earthAndMan,
  ),
  suitability: missing(sources.earthAndMan),
  importance: missing(sources.earthAndMan),
  rating: noRating,
};

export const muzeiko: Place = {
  id: "muzeiko",
  name: { en: "Muzeiko", bg: "Музейко" },
  description: {
    en: "A hands-on science and discovery centre for children.",
    bg: "Интерактивен научен център за деца.",
  },
  address: { en: "3 Prof. Boyan Kamenov St, Sofia", bg: "ул. „Проф. Боян Каменов“ 3, София" },
  location: { latitude: 42.659716, longitude: 23.355057 },
  // Our midpoint of the venue's recommended 2–4 hours, not a venue-stated typical duration.
  visitDurationMinutes: { status: "unverified", value: 180, source: sources.muzeikoFaq },
  openingHours: verified(
    {
      weekly: {
        monday: { status: "closed" },
        tuesday: open("10:00", "18:00"),
        wednesday: open("10:00", "18:00"),
        thursday: open("10:00", "18:00"),
        friday: open("10:00", "18:00"),
        saturday: open("10:00", "18:00"),
        sunday: open("10:00", "18:00"),
      },
      dateExceptions: [],
    },
    sources.muzeikoHours,
  ),
  // Regular time-slot price not confirmed; the voucher price is not a ticket price.
  prices: missing(sources.muzeikoHours),
  suitability: verified(
    {
      explanation: {
        en: "The venue says it is most suitable for children aged 5–12.",
        bg: "Центърът посочва, че е най-подходящ за деца на 5–12 години.",
      },
      interests: [],
      ageGuidance: [
        {
          minimumAgeYears: 5,
          maximumAgeYears: 12,
          description: { en: "Most suitable for ages 5–12", bg: "Най-подходящ за 5–12 години" },
        },
      ],
    },
    sources.muzeikoFaq,
  ),
  importance: missing(sources.muzeikoFaq),
  rating: noRating,
};

export const nationalHistoryMuseum: Place = {
  id: "national-history-museum",
  name: { en: "National History Museum", bg: "Национален исторически музей" },
  description: {
    en: "Bulgaria's largest history museum, from prehistory to modern times.",
    bg: "Най-големият исторически музей в България – от праисторията до днес.",
  },
  address: { en: "16 Vitoshko Lale St, Sofia", bg: "ул. „Витошко лале“ 16, София" },
  location: { latitude: 42.655156, longitude: 23.27091 },
  visitDurationMinutes: missing(sources.historyMuseum),
  // Official: Monday–Sunday; winter (1 Oct–31 Mar) 09:30–18:00, ticket office until 17:15.
  openingHours: verified(everyDay(open("09:30", "18:00")), sources.historyMuseum),
  prices: verified(
    [
      {
        label: { en: "Ticket for accompanying children", bg: "Билет за придружаващи деца" },
        audience: "child",
        conditions: {
          en: "Published accompanying-children categories; rules for this group are not yet confirmed.",
          bg: "Публикувани категории за придружаващи деца; правилата за тази група не са потвърдени.",
        },
        price: missing(sources.historyMuseum),
      },
    ],
    sources.historyMuseum,
  ),
  suitability: missing(sources.historyMuseum),
  importance: {
    status: "unverified",
    value: {
      rationale: { en: "The country's main national history collection.", bg: "Основната национална историческа сбирка." },
      signals: ["historically-significant"],
    },
    source: sources.historyMuseum,
  },
  rating: noRating,
};

export const boyanaChurch: Place = {
  id: "boyana-church",
  name: { en: "Boyana Church", bg: "Боянска църква" },
  description: {
    en: "A small medieval church known for its well-preserved 13th-century frescoes.",
    bg: "Малка средновековна църква, известна със запазените си стенописи от XIII век.",
  },
  address: { en: "1–3 Boyansko Ezero St, Sofia", bg: "ул. „Боянско езеро“ 1–3, София" },
  location: { latitude: 42.644744, longitude: 23.266082 },
  // The venue's 10-minute limit is time inside the church, not total visit duration.
  visitDurationMinutes: missing(sources.boyanaChurch),
  openingHours: verified(everyDay(open("09:00", "17:30")), sources.boyanaChurch),
  prices: verified(
    [
      {
        label: { en: "Child ticket (ages 8 and 12)", bg: "Детски билет (8 и 12 години)" },
        audience: "child",
        conditions: {
          en: "Time inside the church is limited to 10 minutes.",
          bg: "Престоят вътре в църквата е ограничен до 10 минути.",
        },
        price: { status: "missing", value: null, source: sources.boyanaChurch },
      },
    ],
    sources.boyanaChurch,
  ),
  suitability: missing(sources.boyanaChurch),
  importance: {
    status: "unverified",
    value: {
      rationale: { en: "A medieval monument famous for its frescoes.", bg: "Средновековен паметник, известен със стенописите си." },
      signals: ["historically-significant"],
    },
    source: sources.boyanaChurch,
  },
  rating: noRating,
};

export const borisovaGradina: Place = {
  id: "borisova-gradina",
  name: { en: "Borisova Gradina", bg: "Борисова градина" },
  description: {
    en: "Sofia's oldest and largest central park, good for a break outdoors.",
    bg: "Най-старият и голям централен парк на София, подходящ за почивка навън.",
  },
  address: {
    en: "Between Eagle Bridge and Vasil Levski Stadium, Sofia",
    bg: "Между Орлов мост и стадион „Васил Левски“, София",
  },
  location: { latitude: 42.680164, longitude: 23.342171 },
  visitDurationMinutes: missing(sources.borisovaGradina),
  openingHours: missing(sources.borisovaGradina),
  prices: missing(sources.borisovaGradina),
  suitability: missing(sources.borisovaGradina),
  importance: missing(sources.borisovaGradina),
  rating: noRating,
};

/** The six approved Sofia candidates. */
export const sofiaPlaces: Place[] = [
  alexanderNevskyCathedral,
  earthAndManMuseum,
  muzeiko,
  boyanaChurch,
  nationalHistoryMuseum,
  borisovaGradina,
];
