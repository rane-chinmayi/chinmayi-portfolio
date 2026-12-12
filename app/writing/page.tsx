import type { Metadata } from "next";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import PostList from "@/components/writing/PostList";
import { site } from "@/content/site";
import { getAllPosts } from "@/lib/writing";

const header = site.sections.writing;

export const metadata: Metadata = {
  title: header.title,
  description: header.lead,
  alternates: { canonical: "/writing" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.seo.locale,
    title: header.title,
    description: header.lead,
    url: "/writing",
  },
  twitter: { card: "summary_large_image", title: header.title, description: header.lead },
};

/** All posts, ordered by `order`. The page title is the h1. */
export default function WritingIndexPage() {
  return (
    <Section id="writing-index" className="pt-32 md:pt-40">
      <SectionHeader id="writing-index" as="h1" {...header} />
      <PostList posts={getAllPosts()} headingLevel="h2" />
    </Section>
  );
}
