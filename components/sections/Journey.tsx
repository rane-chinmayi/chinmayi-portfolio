import { FileText } from "lucide-react";
import type { CSSProperties } from "react";
import LogoTile from "@/components/ui/LogoTile";
import JourneyProgress from "@/components/ui/JourneyProgress";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import { site } from "@/content/site";
import type { JourneyLogo } from "@/content/types";
import { cn } from "@/lib/cn";

/**
 * Career Journey: a snake path on desktop (row 1 left to right, a rounded turn on
 * the right, row 2 right to left), a vertical timeline below `lg`. One ordered
 * list serves both.
 *
 * Desktop geometry: 4 equal columns; 132x44 year pills centred in their column;
 * 64px between the rows. Connectors run from one pill's edge (50% +/- 66px) to
 * the next one's, so they line up at any width. Row 1 milestones sit above their
 * pill, row 2 milestones below, so they never meet a connector. If you change the
 * pill size or the row gap, update the offsets marked GEOMETRY.
 * The line's progress is animated by ui/JourneyProgress (see globals.css).
 */

// Share of the whole path (0..1) at which each connector starts / how long it is,
// weighted by length (a straight run is ~70px, the turn ~110px). Node i appears
// when the line reaches it.
const SEG_START = [0, 0.15, 0.3, 0.45, 0.7, 0.85];
const SEG_LEN = [0.15, 0.15, 0.15, 0.25, 0.15, 0.15];
const NODE_AT = [0, 0.15, 0.3, 0.45, 0.7, 0.85, 1];

const LINE = "absolute hidden bg-border-strong lg:block";
const CAP =
  "jr-cap absolute hidden size-2.5 rounded-pill border-2 border-border-strong bg-background lg:block";
const TILE =
  "flex size-8 shrink-0 items-center justify-center rounded-[8px]";

/** A logo on its white tile; with no `logo`, the document icon tile (accent-tinted). */
function Logo({ logo, className }: { logo?: JourneyLogo; className?: string }) {
  if (logo) return <LogoTile src={logo.src} alt={logo.alt} size="sm" className={className} />;
  return (
    <span
      aria-hidden="true"
      className={cn("border border-accent/35 bg-accent/15 text-accent-text", TILE, className)}
    >
      <FileText className="size-4" />
    </span>
  );
}

export default function Journey() {
  const { steps, presentLabel, atLabel } = site.journey;
  const nodes = [...steps, { year: presentLabel, milestones: [] }];
  const last = nodes.length - 1;

  return (
    <Section id="journey">
      <SectionHeader id="journey" {...site.sections.journey} />

      <JourneyProgress
        className="jr relative mt-10 lg:mt-12 lg:grid lg:grid-cols-4 lg:gap-y-16"
        label={site.sections.journey.title}
      >
        {/* Mobile/tablet: the vertical line down the left, through the year pills. */}
        <span
          aria-hidden="true"
          className="jr-fill-y absolute bottom-5 left-[41px] top-5 w-0.5 origin-top bg-border-strong lg:hidden"
        />

        {nodes.map((node, i) => {
          const row2 = i >= 4;
          // A year's own `logos` list wins; otherwise one tile per milestone (icon if it has none).
          const yearLogos = "logos" in node ? node.logos : undefined;
          const rowLogos: Array<JourneyLogo | undefined> =
            yearLogos ?? node.milestones.map((m) => (m.logo ? { src: m.logo, alt: m.logoAlt ?? `${m.org ?? m.label} logo` } : undefined));
          const isPresent = i === last;
          // Row 1 (items 0-3): left to right. Row 2 (4-6): right to left, from column 4.
          const placement = row2
            ? ["lg:col-start-4 lg:row-start-2", "lg:col-start-3 lg:row-start-2", "lg:col-start-2 lg:row-start-2"][i - 4]
            : "";
          // GEOMETRY: vertical centre of the 44px pill inside its list item
          // (row 1: pill at the bottom; row 2: pill at the top). The line is 2px tall.
          const lineY = row2 ? "lg:top-[21px]" : "lg:top-[calc(100%-23px)]";
          const segStyle = {
            "--s": SEG_START[i],
            "--l": SEG_LEN[i],
            "--e": (SEG_START[i] ?? 0) + (SEG_LEN[i] ?? 0),
          } as CSSProperties;

          return (
            <li key={node.year} className={cn("relative pb-6 lg:pb-0", i === last && "pb-0", placement)}>
              <div
                data-jr-node
                data-at={NODE_AT[i]}
                className={cn(
                  "jr-node flex items-start gap-4 lg:h-full lg:items-stretch lg:gap-3",
                  row2 ? "lg:flex-col" : "lg:flex-col-reverse",
                )}
              >
                <p
                  className={cn(
                    "flex h-10 w-[84px] shrink-0 items-center justify-center rounded-[14px] border font-heading text-[18px] font-bold lg:mx-auto lg:h-11 lg:w-[132px] lg:text-[20px]",
                    isPresent
                      ? "jr-present-glow border-transparent bg-accent bg-accent-gradient text-on-accent"
                      : "border-border bg-surface text-heading",
                  )}
                >
                  {node.year}
                </p>

                {node.milestones.length > 0 && (
                  <div className="flex min-w-0 flex-1 flex-col lg:mx-auto lg:max-w-[240px] lg:flex-none lg:items-center lg:gap-2 lg:text-center">
                    {/* Desktop: all of this year's logos in one row. On mobile this row only
                        shows for a year with its own `logos`; otherwise each milestone line
                        carries its tile (hidden at lg, so each logo exists once). */}
                    <div className={cn("justify-center gap-2", yearLogos ? "mb-2 flex lg:mb-0" : "hidden lg:flex")}>
                      {rowLogos.map((logo, k) => (
                        <Logo key={logo?.src ?? k} logo={logo} />
                      ))}
                    </div>
                    <ul className="flex flex-col gap-2 lg:gap-1">
                      {node.milestones.map((m) => (
                        <li key={m.label} className="flex items-center gap-3 lg:block">
                          {!yearLogos && <Logo logo={rowLogos[node.milestones.indexOf(m)]} className="lg:hidden" />}
                          <p className="min-w-0 text-[13px] leading-[1.4]">
                            <span className="font-heading font-semibold text-foreground">{m.label}</span>
                            {m.org && (
                              <span className="text-muted">
                                {" "}
                                {atLabel} {m.org}
                              </span>
                            )}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Desktop connectors (decorative). Straight runs. */}
              {i <= 2 && (
                <span aria-hidden="true" className={cn("absolute hidden lg:block lg:left-[calc(50%+66px)] lg:w-[calc(100%-132px)] lg:h-0.5", lineY)}>
                  <span className={cn(LINE, "inset-0 jr-fill-x origin-left")} style={segStyle} />
                  <span className={cn(CAP, "-right-[5px] -top-[4px]")} style={segStyle} />
                </span>
              )}
              {/* The turn on the right: a rounded C from pill 2023 down to pill 2024.
                  GEOMETRY: 44px pill + 64px row gap = 108px between pill centres. */}
              {i === 3 && (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 110"
                  className="absolute hidden h-[110px] w-5 overflow-visible lg:left-[calc(50%+66px)] lg:top-[calc(100%-23px)] lg:block"
                  style={segStyle}
                  fill="none"
                >
                  <path
                    d="M0 1 H4 A16 16 0 0 1 20 17 V93 A16 16 0 0 1 4 109 H0"
                    pathLength={1}
                    strokeWidth={2}
                    className="jr-draw"
                    style={{ stroke: "var(--border-strong)" }}
                  />
                </svg>
              )}
              {i === 3 && (
                <span
                  aria-hidden="true"
                  className={cn(CAP, "lg:left-[calc(50%+61px)] lg:top-[calc(100%+81px)]")}
                  style={segStyle}
                />
              )}
              {/* Row 2 runs right to left. The last one ends in an arrowhead into "Present". */}
              {(i === 4 || i === 5) && (
                <span aria-hidden="true" className={cn("absolute hidden lg:block lg:right-[calc(50%+66px)] lg:w-[calc(100%-132px)] lg:h-0.5", lineY)}>
                  <span className={cn(LINE, "inset-0 jr-fill-x origin-right")} style={segStyle} />
                  {i === 4 ? (
                    <span className={cn(CAP, "-left-[5px] -top-[4px]")} style={segStyle} />
                  ) : (
                    <span
                      className="jr-cap absolute -left-[3px] -top-[5px] hidden size-3 -rotate-45 border-b-2 border-l-2 border-border-strong lg:block"
                      style={segStyle}
                    />
                  )}
                </span>
              )}
            </li>
          );
        })}
      </JourneyProgress>
    </Section>
  );
}
