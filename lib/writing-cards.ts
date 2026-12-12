export interface WritingCardData {
  slug: string;
  title: string;
  series: string;
}

/**
 * Post titles for the share images (edge runtime: no fs, so no lib/writing.ts).
 * Inlined from content/writing by next.config.mjs.
 */
export function getWritingCard(slug: string): WritingCardData | undefined {
  try {
    const cards = JSON.parse(process.env.WRITING_OG_CARDS ?? "[]") as WritingCardData[];
    return cards.find((card) => card.slug === slug);
  } catch {
    return undefined;
  }
}
