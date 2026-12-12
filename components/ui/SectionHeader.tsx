import { Fragment } from "react";
import { cn } from "@/lib/cn";
import { reveal } from "@/lib/reveal";
import Eyebrow from "./Eyebrow";
import Lead from "./Lead";

interface SectionHeaderProps {
  /** The section's id. The heading gets `${id}-title` (used by aria-labelledby). */
  id: string;
  eyebrow?: string;
  /** A "\n" in the title is a line break from `sm` up (a space on phones). */
  title: string;
  lead?: string;
  /** "large" is the closing call-to-action heading; "sub" a smaller sub-section heading (h3). */
  size?: "default" | "large" | "sub";
  /** Heading element: h2 on the homepage; h1 on a page where this is the title. */
  as?: "h1" | "h2" | "h3";
  className?: string;
}

/** Eyebrow + Poppins h2 + centred lead. */
export default function SectionHeader({
  id,
  eyebrow,
  title,
  lead,
  size = "default",
  as: Heading = "h2",
  className,
}: SectionHeaderProps) {
  const lines = title.split("\n");

  return (
    <div className={cn("text-center", className)} {...reveal()}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Heading
        id={`${id}-title`}
        className={cn(
          "text-balance font-heading text-heading",
          // No eyebrow above it (sub headings): the section supplies the top spacing.
          (eyebrow || size !== "sub") && "mt-4",
          size === "sub" ? "text-[clamp(28px,3vw,36px)] font-bold leading-[1.2]" : "mb-3",
          size === "large" && "text-h2-xl leading-[1.25]",
          size === "default" && "text-h2",
        )}
      >
        {lines.map((line, index) => (
          <Fragment key={line}>
            {index > 0 && (
              <>
                <br className="hidden sm:block" />
                <span className="sm:hidden"> </span>
              </>
            )}
            {line}
          </Fragment>
        ))}
      </Heading>
      {lead && <Lead>{lead}</Lead>}
    </div>
  );
}
