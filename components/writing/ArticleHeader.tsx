import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import Chip from "@/components/ui/Chip";
import { site } from "@/content/site";
import type { PostItem } from "@/content/types";

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

/** Top of an article: back link, series chip, h1, lead, meta row. */
export default function ArticleHeader({ post }: { post: PostItem }) {
  return (
    <header>
      <Link
        href="/writing"
        className="inline-flex items-center gap-2 rounded-pill text-[14px] font-semibold text-muted transition-colors hover:text-foreground active:text-muted"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        {site.writing.page.backLabel}
      </Link>

      <div className="mt-8">
        <Chip tone="accent">{post.series}</Chip>
      </div>
      <h1 id="post-title" className="mt-5 text-balance font-heading text-case-title text-heading">
        {post.title}
      </h1>
      <p className="mt-5 max-w-[720px] text-[18px] leading-[1.65] text-muted">{post.summary}</p>

      <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px] text-subtle">
        <span>
          {site.name} <span aria-hidden="true">·</span> {post.readingTime}
        </span>
        {post.date && (
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        )}
        <Chip tone="muted">{post.type}</Chip>
      </p>
    </header>
  );
}
