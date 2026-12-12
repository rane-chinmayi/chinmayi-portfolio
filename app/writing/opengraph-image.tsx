import { site } from "@/content/site";
import { ogCardSize, renderOgCard } from "@/lib/og-card";

export const runtime = "edge";
export const alt = "Writing by Chinmayi Rane";
export const size = ogCardSize;
export const contentType = "image/png";

/** Share card for /writing (a page-level openGraph replaces the root one, so it needs its own). */
export default async function WritingIndexImage() {
  return renderOgCard({
    category: site.writing.page.ogFooter,
    title: site.sections.writing.title,
    footer: site.tagline,
  });
}
