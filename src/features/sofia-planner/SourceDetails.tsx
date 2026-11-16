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
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-2 gap-y-1 text-xs text-muted-foreground">
      <dt className="font-medium">Source</dt>
      <dd className="min-w-0 break-words text-foreground">
        {source.url ? (
          <a
            href={source.url}
            target={download ? undefined : "_blank"}
            rel="noreferrer"
            download={download || undefined}
            className="inline-flex items-start gap-1 underline decoration-border underline-offset-4 hover:decoration-foreground"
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
      {licence && (
        <>
          <dt className="font-medium">Licence</dt>
          <dd>{licence}</dd>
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
