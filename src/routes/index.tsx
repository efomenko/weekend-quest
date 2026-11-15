import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/AppShell";
import { SofiaPlanner } from "@/features/sofia-planner/SofiaPlanner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sofia family trip planner | Weekend Quest" },
      {
        name: "description",
        content:
          "Preview a curated Sofia family day, choose walking or public transport, and explore sourced route estimates.",
      },
      { property: "og:title", content: "Sofia family trip planner | Weekend Quest" },
      {
        property: "og:description",
        content:
          "Preview a curated Sofia family day, choose walking or public transport, and explore sourced route estimates.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <AppShell>
      <SofiaPlanner />
    </AppShell>
  );
}
