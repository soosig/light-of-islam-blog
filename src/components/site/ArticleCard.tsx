import { Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import type { Post } from "@/lib/blog-data";
import { PostCover } from "@/components/site/PostCover";

export function ArticleCard({ post, variant = "default" }: { post: Post; variant?: "default" | "compact" }) {
  if (variant === "compact") {
    return (
      <Link
        to="/article/$slug"
        params={{ slug: post.slug }}
        className="group flex gap-4 items-start"
      >
        <PostCover slug={post.slug} title={post.title} className="h-20 w-24 flex-shrink-0 rounded object-cover" />
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-wider text-gold font-semibold">{post.category}</p>
          <h3 className="mt-1 font-display text-base leading-snug text-foreground group-hover:text-emerald line-clamp-2">
            {post.title}
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">{post.readTime} min read</p>
        </div>
      </Link>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card card-hover">
      <Link to="/article/$slug" params={{ slug: post.slug }} className="block aspect-[16/10] overflow-hidden bg-secondary">
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider">
          <span className="font-semibold text-gold">{post.category}</span>
          <span className="text-muted-foreground">•</span>
          <span className="flex items-center gap-1 text-muted-foreground normal-case tracking-normal">
            <Clock className="h-3 w-3" /> {post.readTime} min
          </span>
        </div>
        <h3 className="mt-3 font-display text-xl leading-snug text-foreground group-hover:text-emerald transition-colors">
          <Link to="/article/$slug" params={{ slug: post.slug }}>{post.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{post.excerpt}</p>
        <div className="mt-4 flex items-center justify-between pt-4 border-t border-border/60 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">{post.author}</span>
          <span>{post.date}</span>
        </div>
      </div>
    </article>
  );
}
