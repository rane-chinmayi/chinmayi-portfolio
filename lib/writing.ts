import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { PostItem } from "@/content/types";

/**
 * Posts: content/writing/<slug>.mdx, YAML frontmatter + MDX body. Server-only.
 * Validated when read, so a bad field fails `next build` with the file and field.
 */
const DIR = path.join(process.cwd(), "content", "writing");
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

type Data = Record<string, unknown>;

function fail(file: string, field: string, problem: string): never {
  throw new Error(
    `content/writing/${file}: frontmatter "${field}" ${problem}. ` +
      `Required: title, slug, summary, type, series, date ("" or YYYY-MM-DD), readingTime, ` +
      `tags, linkedinUrl, order; optional: credit.`,
  );
}

function text(data: Data, file: string, key: string): string {
  const value = data[key];
  if (typeof value !== "string" || value.trim() === "") {
    fail(file, key, "is missing or not a non-empty string");
  }
  return value;
}

function parse(file: string): PostItem {
  const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
  const fileSlug = file.replace(/\.mdx$/, "");

  const slug = text(data, file, "slug");
  if (!SLUG.test(slug)) fail(file, "slug", "must be lowercase letters, digits and hyphens");
  if (slug !== fileSlug) fail(file, "slug", `must match the file name ("${fileSlug}")`);

  // YAML turns an unquoted 2026-01-31 into a Date; accept both.
  let date = data.date ?? "";
  if (date instanceof Date) date = date.toISOString().slice(0, 10);
  if (typeof date !== "string" || (date !== "" && !DATE.test(date))) {
    fail(file, "date", 'must be "" or YYYY-MM-DD');
  }

  if (typeof data.order !== "number" || !Number.isFinite(data.order)) {
    fail(file, "order", "must be a number");
  }
  const tags = data.tags;
  if (!Array.isArray(tags) || tags.some((t) => typeof t !== "string" || t.trim() === "")) {
    fail(file, "tags", "is missing or not a list of non-empty strings");
  }
  if (data.credit !== undefined && typeof data.credit !== "string") {
    fail(file, "credit", "must be a string");
  }

  return {
    title: text(data, file, "title"),
    slug,
    summary: text(data, file, "summary"),
    type: text(data, file, "type"),
    series: text(data, file, "series"),
    date,
    readingTime: text(data, file, "readingTime"),
    tags: tags as string[],
    linkedinUrl: text(data, file, "linkedinUrl"),
    ...(data.credit ? { credit: data.credit as string } : {}),
    order: data.order,
    body: content,
  };
}

let cache: PostItem[] | null = null;

/** All posts sorted by `order` (cached in production, re-read in dev). */
export function getAllPosts(): PostItem[] {
  if (cache && process.env.NODE_ENV === "production") return cache;

  const posts = fs
    .readdirSync(DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map(parse)
    .sort((a, b) => a.order - b.order);

  const seen = new Map<string, string>();
  for (const post of posts) {
    for (const [field, value] of [
      ["slug", post.slug],
      ["order", String(post.order)],
    ] as const) {
      const key = `${field}:${value}`;
      const other = seen.get(key);
      if (other) {
        throw new Error(
          `content/writing/${post.slug}.mdx: frontmatter "${field}" (${value}) is already used by ${other}.mdx`,
        );
      }
      seen.set(key, post.slug);
    }
  }

  cache = posts;
  return posts;
}

export function getPostBySlug(slug: string): PostItem | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

/** The post after `slug` by `order`, wrapping round; undefined if it is the only one. */
export function getNextPost(slug: string): PostItem | undefined {
  const all = getAllPosts();
  const index = all.findIndex((post) => post.slug === slug);
  if (index === -1 || all.length < 2) return undefined;
  return all[(index + 1) % all.length];
}
