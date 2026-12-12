import { ArrowRight } from "lucide-react";
import Card from "@/components/ui/Card";
import Chip from "@/components/ui/Chip";
import { postHref, site } from "@/content/site";
import type { PostItem } from "@/content/types";

/** Post card (homepage Writing section and /writing): the whole card links to the article. */
export default function PostCard({
  post,
  headingLevel: Heading = "h3",
}: {
  post: PostItem;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <Card href={postHref(post.slug)} className="flex h-full flex-col gap-3 p-7">
      <Chip className="self-start">{post.type}</Chip>
      <Heading className="font-heading text-[20px] font-semibold leading-[1.35] text-foreground">
        {post.title}
      </Heading>
      <span className="mt-auto flex items-center gap-1.5 text-[14px] font-semibold text-accent-text">
        {site.writing.readLabel}
        <ArrowRight className="size-4" aria-hidden="true" />
      </span>
    </Card>
  );
}
