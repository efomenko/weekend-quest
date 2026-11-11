import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/AppShell";
import { appConfig } from "@/config/app";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: appConfig.name },
      { name: "description", content: appConfig.tagline },
      { property: "og:title", content: appConfig.name },
      { property: "og:description", content: appConfig.tagline },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <AppShell>
      <section className="space-y-3">
        <h1 className="font-display text-3xl font-bold tracking-tight md:text-5xl">{appConfig.name}</h1>
        <p className="max-w-prose text-muted-foreground md:text-lg">{appConfig.tagline}</p>
      </section>
    </AppShell>
  );
}
