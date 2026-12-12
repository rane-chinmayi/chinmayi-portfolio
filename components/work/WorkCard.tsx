import { ArrowRight } from "lucide-react";
import Card from "@/components/ui/Card";
import Chip from "@/components/ui/Chip";
import CardCursor from "@/components/work/CardCursor";
import { caseStudyHref, site } from "@/content/site";
import type { WorkItem } from "@/content/types";
import { outcomeLine } from "@/lib/work";

interface WorkCardProps {
  item: WorkItem;
  /** Heading level of the title: h3 under a section h2, h2 under a page h1. */
  headingLevel?: "h2" | "h3";
}

/** Case-study card: category chip, title, summary, outcome line (arrow pinned to the bottom). */
export default function WorkCard({ item, headingLevel = "h3" }: WorkCardProps) {
  const Heading = headingLevel;

  return (
    <Card href={caseStudyHref(item.slug)} className="relative flex h-full flex-col p-6 sm:p-8">
      <Chip className="mb-4 self-start">{item.category}</Chip>
      <Heading className="mb-2 font-heading text-[22px] font-semibold text-foreground">
        {item.title}
      </Heading>
      <p className="mb-4 line-clamp-3 text-[15px] leading-[1.6] text-muted">{item.summary}</p>
      <p className="mt-auto flex items-center gap-1.5 text-[14px] font-semibold text-accent-text">
        <span>{outcomeLine(item)}</span>
        <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
      </p>
      <CardCursor label={site.work.cursorLabel} />
    </Card>
  );
}
