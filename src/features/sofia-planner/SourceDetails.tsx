import { ExternalLink } from "lucide-react";
import type { SourceReference } from "@/domain/trip-planner";

const checkDateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function SourceDetails({ source }: { source: SourceReference }) {
  return (
    <div className="space-y-1 text-xs text-muted-foreground">
      <div className="flex flex-wrap items-start gap-1">
        <span className="shrink-0">Source:</span>
        {source.url ? (
          <a
            href={source.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-w-0 items-start gap-1 break-words text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
          >
            <span>{source.label}</span>
            <ExternalLink className="mt-0.5 size-3 shrink-0" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ) : (
          <span>{source.label}</span>
        )}
      </div>
      <p>
        {source.lastCheckedDate
          ? `Checked ${checkDateFormatter.format(new Date(`${source.lastCheckedDate}T00:00:00Z`))}`
          : "Check date unavailable"}
      </p>
    </div>
  );
}
