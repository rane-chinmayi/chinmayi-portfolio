import { cn } from "@/lib/cn";
import { reveal } from "@/lib/reveal";
import type { PostItem } from "@/content/types";
import PostCard from "./PostCard";

/** Grid of post cards: 1 = narrow centred, 2 = centred pair, 3+ = three columns. */
export default function PostList({
  posts,
  headingLevel,
}: {
  posts: PostItem[];
  headingLevel?: "h2" | "h3";
}) {
  const gridClass =
    posts.length > 2
      ? "lg:grid-cols-3"
      : posts.length === 2
        ? "mx-auto max-w-[800px] md:grid-cols-2"
        : "mx-auto max-w-[400px]";

  return (
    <ul className={cn("mt-12 grid gap-5", gridClass)}>
      {posts.map((post, index) => (
        <li key={post.slug} {...reveal(index, 3)}>
          <PostCard post={post} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
