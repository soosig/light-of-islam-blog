import { createFileRoute } from "@tanstack/react-router";
import { articlesQuery } from "@/lib/posts";
import { pageHead } from "@/lib/seo";
import { WritingsArchive } from "@/components/site/WritingsArchive";

type Search = { q?: string; topic?: string };

export const Route = createFileRoute("/writings")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    q: typeof s.q === "string" && s.q ? s.q : undefined,
    topic: typeof s.topic === "string" && s.topic ? s.topic : undefined,
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(articlesQuery),
  head: () =>
    pageHead({
      title: "Writings",
      path: "/writings",
      description:
        "Essays and research by Hamza Nasir on faith, technology, modern ideologies, the unseen and the end times.",
    }),
  component: WritingsPage,
});

function WritingsPage() {
  const { articles, offline } = Route.useLoaderData();
  const { q, topic } = Route.useSearch();
  return (
    <WritingsArchive
      articles={articles}
      offline={offline}
      initialQuery={q}
      initialTopic={topic ?? null}
    />
  );
}
