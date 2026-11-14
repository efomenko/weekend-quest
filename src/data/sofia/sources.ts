import type { SourceReference } from "@/domain/trip-planner";

/** Date on which the listed source facts were checked. */
export const CHECKED_ON = "2026-11-11";

/** Date the transit and walking data were downloaded and routes calculated. */
export const ROUTES_CHECKED_ON = "2026-11-13";

/** Official venue restrictions and museum ticket categories rechecked in this review. */
export const REVIEW_CHECKED_ON = "2026-11-14";

const verified = (label: string, url: string): Extract<SourceReference, { status: "verified" }> => ({
  status: "verified",
  label,
  url,
  lastCheckedDate: CHECKED_ON,
});

export const sources = {
  alexanderNevsky: verified(
    "Visit Sofia – St. Alexander Nevsky Cathedral",
    "https://visitsofia.bg/en/cityinfrastructure/what-to-see/temples/st-alexander-nevsky-cathedral",
  ),
  earthAndMan: verified(
    "Earth and Man National Museum – Working hours and prices",
    "https://www.earthandman.org/language/en/working-hours-prices/",
  ),
  muzeikoFaq: verified("Muzeiko – FAQ", "https://muzeiko.com/en/faq"),
  muzeikoHours: verified(
    "Muzeiko – Prices and working hours",
    "https://muzeiko.com/en/pages/ceni-i-rabotno-vreme-36.html",
  ),
  historyMuseum: verified(
    "National History Museum – Prices and working time",
    "https://historymuseum.org/prices-and-working-time/",
  ),
  historyMuseumReview: {
    ...verified("National History Museum – Prices and working time", "https://historymuseum.org/prices-and-working-time/"),
    lastCheckedDate: REVIEW_CHECKED_ON,
  },
  earthAndManReview: {
    ...verified("Earth and Man – Working hours and prices", "https://www.earthandman.org/language/en/working-hours-prices/"),
    lastCheckedDate: REVIEW_CHECKED_ON,
  },
  boyanaChurchReview: {
    ...verified("Boyana Church – Visitors information", "https://boyanachurch.info/en/visitors-information-en/"),
    lastCheckedDate: REVIEW_CHECKED_ON,
  },
  boyanaChurch: verified(
    "Boyana Church – Visitors information",
    "https://boyanachurch.info/en/visitors-information-en/",
  ),
  borisovaGradina: verified(
    "Visit Sofia – Borisova Gradina",
    "https://visitsofia.bg/bg/cityinfrastructure/%D0%BA%D0%B0%D0%BA%D0%B2%D0%BE-%D0%B4%D0%B0-%D0%BF%D0%BE%D1%81%D0%B5%D1%82%D1%8F/%D0%B7%D0%B5%D0%BB%D0%B5%D0%BD%D0%B0-%D1%81%D0%BE%D1%84%D0%B8%D1%8F/borisova-gradina-garden",
  ),
  /** Feed version 1.1 (valid 2026-11-13 to 2027-11-13), downloaded 2026-11-13. */
  sofiaGtfs: {
    ...verified(
      "Sofia Urban Mobility Center GTFS, CC BY 4.0 (travel times derived by Weekend Quest)",
      "https://gtfs.sofiatraffic.bg/api/v1/static",
    ),
    lastCheckedDate: ROUTES_CHECKED_ON,
  },
  /** OSM footpaths via Overpass API, downloaded 2026-11-13; ODbL allows storing derived results. */
  osmWalking: {
    ...verified(
      "© OpenStreetMap contributors, ODbL (walking times derived by Weekend Quest)",
      "https://www.openstreetmap.org/copyright",
    ),
    lastCheckedDate: ROUTES_CHECKED_ON,
  },
};

/** A fact with no available source. */
export const noSource = (label: string): SourceReference => ({
  status: "missing",
  label,
  url: null,
  lastCheckedDate: null,
});
