import { Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import type { Post } from "@/lib/blog-data";

export function ArticleCard({ post }: { post: Post }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition hover:shadow-lg hover:-translate-y-0.5">
      <Link to="/blog" className="block aspect-[16/10] overflow-hidden bg-secondary">
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs">
          <span className="rounded-full bg-emerald/10 px-2.5 py-1 font-medium text-emerald">
            {post.category}
          </span>
          <span className="flex items-center gap-1 text-muted-foreground">
            <Clock className="h-3 w-3" /> {post.readTime} min read
          </span>
        </div>
        <h3 className="mt-3 font-display text-xl leading-snug text-foreground group-hover:text-emerald transition-colors">
          <Link to="/blog">{post.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{post.excerpt}</p>
        <div className="mt-4 flex items-center justify-between pt-4 border-t border-border/60 text-xs text-muted-foreground">
          <span>{post.author}</span>
          <span>{post.date}</span>
        </div>
      </div>
    </article>
  );
}
