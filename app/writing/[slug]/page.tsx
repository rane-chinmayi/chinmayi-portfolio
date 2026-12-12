import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MdxBody from "@/components/mdx/MdxBody";
import Container from "@/components/ui/Container";
import JsonLd from "@/components/ui/JsonLd";
import ProfileCard from "@/components/ui/ProfileCard";
import ArticleHeader from "@/components/writing/ArticleHeader";
import PostCard from "@/components/writing/PostCard";
import { postHref, site } from "@/content/site";
import { articleJsonLd } from "@/lib/structured-data";
import { getAllPosts, getNextPost, getPostBySlug } from "@/lib/writing";

interface PageProps {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  const url = postHref(post.slug);

  return {
    title: post.title,
    description: post.summary,
    keywords: [...post.tags, ...site.seo.keywords],
    alternates: { canonical: url },
    // The share image comes from ./opengraph-image.tsx.
    openGraph: {
      type: "article",
      siteName: site.name,
      locale: site.seo.locale,
      title: post.title,
      description: post.summary,
      url,
      authors: [site.name],
      tags: post.tags,
      ...(post.date && { publishedTime: post.date }),
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.summary },
  };
}

export default function PostPage({ params }: PageProps) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();
  const next = getNextPost(post.slug);

  return (
    <article aria-labelledby="post-title">
      <JsonLd data={articleJsonLd(post)} />
      <Container className="pb-20 pt-32 md:pb-[120px] md:pt-40">
        <ArticleHeader post={post} />
        <div className="mt-14 md:mt-16">
          <MdxBody source={post.body} />
          {post.credit && (
            <p className="mt-12 max-w-[720px] text-[14px] italic leading-[1.6] text-subtle">
              {post.credit}
            </p>
          )}
        </div>

        <div className="mt-16">
          <ProfileCard {...site.writing.followCta.profile} href={site.links.linkedin} />
        </div>

        {next && (
          <section aria-labelledby="keep-reading-title" className="mx-auto mt-16 max-w-[720px]">
            <h2
              id="keep-reading-title"
              className="mb-4 text-[12px] font-semibold uppercase tracking-eyebrow text-subtle"
            >
              {site.writing.page.keepReadingLabel}
            </h2>
            <PostCard post={next} />
          </section>
        )}
      </Container>
    </article>
  );
}
