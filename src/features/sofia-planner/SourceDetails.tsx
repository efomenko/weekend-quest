import { Download, ExternalLink } from "lucide-react";
import type { SourceReference } from "@/domain/trip-planner";

const checkDateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** Direct data files or archive endpoints start a download rather than opening a page. */
function isDownloadLink(url: string): boolean {
  const path = new URL(url).pathname.toLowerCase();
  return /\.(zip|csv|txt|json|xml|pbf|osm|gz)$/.test(path) || /\/api\/.*\/static\/?$/.test(path);
}

/** Licence named in the source label itself; nothing is added that the label does not state. */
function licenceIn(label: string): string | null {
  return label.match(/CC BY(?:-SA)? \d\.\d|ODbL/)?.[0] ?? null;
}

export function SourceDetails({ source }: { source: SourceReference }) {
  const download = source.url ? isDownloadLink(source.url) : false;
  const licence = licenceIn(source.label);
  const transit = source.url === "https://gtfs.sofiatraffic.bg/api/v1/static";
  const walking = source.url === "https://www.openstreetmap.org/copyright";
  // Presentation of attribution and methods already documented in the curated README.
  const attribution = transit
    ? "Contains public transport data from Sofia Urban Mobility Center, licensed under CC BY 4.0. Travel times were calculated by Weekend Quest and are not official. The feed was not changed."
    : walking
      ? "© OpenStreetMap contributors, ODbL. Walking times were calculated by Weekend Quest."
      : null;
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-2 gap-y-2 text-sm text-muted-foreground">
      <dt className="font-medium">Source</dt>
      <dd className="min-w-0 break-words text-foreground">
        {source.url ? (
          <a
            href={source.url}
            target={download ? undefined : "_blank"}
            rel="noreferrer"
            download={download || undefined}
            className="inline-flex flex-wrap items-start gap-1 underline decoration-border underline-offset-4 hover:decoration-foreground"
          >
            <span>{source.label}</span>
            {download ? (
              <>
                <Download className="mt-0.5 size-3 shrink-0" aria-hidden="true" />
                <span className="font-medium">(download data file)</span>
              </>
            ) : (
              <>
                <ExternalLink className="mt-0.5 size-3 shrink-0" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </>
            )}
          </a>
        ) : (
          <span>{source.label}</span>
        )}
      </dd>
      {attribution && (
        <>
          <dt className="font-medium">About</dt>
          <dd className="min-w-0">
            {transit
              ? "Median door-to-door estimates for departures every 15 minutes, 10:00–15:45 on 21 November 2026, derived from GTFS feed 1.1."
              : "Shortest paths on OpenStreetMap footways at an assumed 4.5 km/h; this pace is unverified for families with children."}
          </dd>
          <dt className="font-medium">Credit</dt>
          <dd className="min-w-0">{attribution}</dd>
        </>
      )}
      {licence && (
        <>
          <dt className="font-medium">Licence</dt>
          <dd>
            {transit || walking ? (
              <a
                href={
                  transit
                    ? "https://creativecommons.org/licenses/by/4.0/"
                    : "https://www.openstreetmap.org/copyright"
                }
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4"
              >
                {licence} — read licence <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : (
              licence
            )}
          </dd>
        </>
      )}
      {transit && (
        <>
          <dt className="font-medium">Terms</dt>
          <dd>
            <a
              href="https://www.sofia.bg/bg/w/6679634"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              Sofia public transport data reuse terms{" "}
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </dd>
        </>
      )}
      <dt className="font-medium">Checked</dt>
      <dd>
        {source.lastCheckedDate
          ? checkDateFormatter.format(new Date(`${source.lastCheckedDate}T00:00:00Z`))
          : "Check date unavailable"}
      </dd>
    </dl>
  );
}
