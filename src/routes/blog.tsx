import { createFileRoute } from "@tanstack/react-router";
import { articlesQuery } from "@/lib/posts";
import { pageHead } from "@/lib/seo";
import { WritingsArchive } from "@/components/site/WritingsArchive";

// The old address of the archive. Kept so existing links still work; search
// engines are pointed at /writings by the canonical link.
export const Route = createFileRoute("/blog")({
  loader: ({ context }) => context.queryClient.ensureQueryData(articlesQuery),
  head: () => pageHead({ title: "Writings", path: "/writings" }),
  component: BlogPage,
});

function BlogPage() {
  const { articles, offline } = Route.useLoaderData();
  return <WritingsArchive articles={articles} offline={offline} />;
}
