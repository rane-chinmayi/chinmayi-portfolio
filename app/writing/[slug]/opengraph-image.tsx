import { site } from "@/content/site";
import { ogCardSize, renderOgCard } from "@/lib/og-card";
import { getWritingCard } from "@/lib/writing-cards";

// Edge runtime (next/og fails on Windows under Node); titles come from lib/writing-cards.ts.
export const runtime = "edge";
export const alt = "Article by Chinmayi Rane";
export const size = ogCardSize;
export const contentType = "image/png";

export default async function PostImage({ params }: { params: { slug: string } }) {
  const card = getWritingCard(params.slug);
  if (!card) return new Response("Not found", { status: 404 });

  return renderOgCard({
    category: card.series,
    title: card.title,
    footer: site.writing.page.ogFooter,
  });
}
