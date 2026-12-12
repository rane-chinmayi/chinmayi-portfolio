import { ArrowRight, FileText } from "lucide-react";
import Card from "@/components/ui/Card";
import CardSlider from "@/components/ui/CardSlider";
import IconTile from "@/components/ui/IconTile";
import LogoTile from "@/components/ui/LogoTile";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import { cn } from "@/lib/cn";
import { newTabProps } from "@/lib/links";
import { reveal } from "@/lib/reveal";
import { site } from "@/content/site";
import type { RoleItem } from "@/content/types";

/** One role card (logo, title row, company line, then the outcome blocks or bullets). */
function RoleCard({ role, withDot = false }: { role: RoleItem; withDot?: boolean }) {
  return (
    <Card className="relative px-6 py-6 sm:px-8 sm:py-[30px]">
      {/* Dot (timeline only): centred on the line and on the title row. */}
      {withDot && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute -left-[31px] top-[40px] -translate-x-1/2 -translate-y-1/2 rounded-pill shadow-dot sm:top-[46px]",
            role.current ? "size-4 bg-accent" : "size-5 border-2 border-accent-text bg-marker",
          )}
        />
      )}
      <div className="flex items-center gap-5">
        {role.logo && (
          <LogoTile src={role.logo} alt={role.logoAlt ?? `${role.company} logo`} size="lg" />
        )}
        {/* Title + dates share the first row from `sm`; on phones the dates drop below the company line. */}
        <div className="grid min-w-0 flex-1 gap-x-4 sm:grid-cols-[1fr_auto]">
          <h3 className="font-heading text-[20px] font-semibold leading-8 text-foreground">
            {role.title}
          </h3>
          <p className="order-last mt-1 text-[13px] leading-6 text-muted sm:order-none sm:col-start-2 sm:row-start-1 sm:mt-0 sm:leading-8">
            {role.dates}
          </p>
          <p className="mt-1.5 text-[15px] font-semibold leading-[1.6] text-accent-text sm:col-span-2">
            {role.company} · {role.location}
          </p>
        </div>
      </div>

      {role.outcomes ? (
        <ul className="mt-6 grid gap-3 sm:grid-cols-3">
          {role.outcomes.map(({ metric, text }) => (
            <li key={metric} className="rounded-inner border border-border-soft bg-fill-subtle p-4">
              <p className="font-heading text-[18px] font-semibold leading-[1.3] text-accent-text">
                {metric}
              </p>
              <p className="mt-1.5 text-[14px] leading-[1.6] text-muted">{text}</p>
            </li>
          ))}
        </ul>
      ) : (
        /* Body lines up with the text, not the logo (tile 40/48px + 20px gap). */
        <div className={cn("mt-3", role.logo && "pl-[60px] sm:pl-[68px]")}>
          {role.context && (
            <p className="text-[15px] italic leading-[1.6] text-muted">{role.context}</p>
          )}
          <ul className={cn("flex flex-col gap-2.5", role.context && "mt-3")}>
            {role.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3 text-[16px] leading-[1.7] text-muted">
                <span
                  aria-hidden="true"
                  className="mt-[0.7em] size-1.5 shrink-0 rounded-pill bg-accent"
                />
                <span className="min-w-0">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}

export default function Experience() {
  const {
    roles,
    earlierRoles,
    education,
    educationIntro,
    gpaLabel,
    highlightsLabel,
    publicationsIntro,
    readPaperLabel,
    slider,
  } = site.experience;
  const { pastRoles, education: showEducation } = site.features;
  // Draft placeholders (`draft: true`) never render.
  const publications = site.experience.publications.filter(
    (paper) => !paper.draft,
  );

  return (
    <Section id="experience" width="timeline">
      <SectionHeader id="experience" {...site.sections.experience} />

      {pastRoles ? (
        /* Timeline (past roles on): 36px of left padding, a 2px line centred 6px in, one
           glass card + dot per role, 36px apart. */
        <ol className="relative mt-12 flex flex-col gap-9 pl-9">
          <span
            aria-hidden="true"
            className="absolute bottom-1.5 left-[5px] top-1.5 w-0.5 bg-border-soft"
          />
          {roles.map((role) => (
            <li key={`${role.title}-${role.dates}`} {...reveal()}>
              <RoleCard role={role} withDot />
            </li>
          ))}
        </ol>
      ) : (
        /* Just the current role: one card, no timeline line or dot. */
        <div className="mt-12" {...reveal()}>
          {roles.filter((role) => role.current).map((role) => (
            <RoleCard key={role.title} role={role} />
          ))}
          <p className="mt-6 text-center text-[14px] text-muted">
            {earlierRoles.before}
            <a
              href={site.links.resume}
              {...newTabProps}
              className="font-medium text-accent-text underline decoration-accent-text/40 underline-offset-4 transition-colors hover:decoration-accent-text"
            >
              {earlierRoles.linkLabel}
              <span className="sr-only">{site.labels.opensInNewTab}</span>
            </a>
            {earlierRoles.after}
          </p>
        </div>
      )}

      {/* Education: its own sub-section header (h3) so the cards don't read as more jobs.
          The cards keep the timeline cards' left edge (36px in), width and padding. */}
      {showEducation && (
      <section
          id="education"
          aria-labelledby="education-title"
          className="mt-[72px] sm:mt-28"
        >
          <SectionHeader id="education" as="h3" size="sub" {...educationIntro} />
          <ul className={cn("mt-8 grid gap-6 sm:mt-10 sm:grid-cols-2", pastRoles && "pl-9")}>
            {education.map((item, index) => (
              <li key={item.degree} {...reveal(index, 2)}>
                <Card className="flex h-full flex-col px-6 py-6 sm:px-8 sm:py-[30px]">
                  <div className="flex items-start justify-between gap-3">
                    <LogoTile src={item.logo} alt={item.logoAlt} size="md" />
                    <p className="whitespace-nowrap rounded-pill border border-border-chip px-3 py-1 text-[13px] leading-[1.4] text-muted">
                      {item.dates}
                    </p>
                  </div>
                  <h4 className="mt-5 font-heading text-[19px] font-semibold leading-[1.35] text-heading">
                    {item.degree}
                  </h4>
                  <p className="mt-1.5 text-[15px] leading-[1.5] text-muted">
                    {item.school}
                  </p>
                  <p className="mt-4 inline-flex self-start rounded-pill border border-accent/35 bg-accent/15 px-4 py-1.5 text-[14px] font-medium text-accent-text">
                    {gpaLabel} {item.gpa}
                    {item.gpaNote ? ` · ${item.gpaNote}` : ""}
                  </p>
                  <hr className="my-5 border-border" />
                  <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">
                    {highlightsLabel}
                  </p>
                  <ul className="flex flex-col gap-2">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-3 text-[15px] leading-[1.6] text-muted"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.6em] size-1.5 shrink-0 rounded-pill bg-accent"
                        />
                        <span className="min-w-0">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      )}

      {publications.length > 0 && (
        <section
          id="publications"
          aria-labelledby="publications-title"
          className="mt-[72px] sm:mt-28"
        >
          <SectionHeader
            id="publications"
            as="h3"
            size="sub"
            {...publicationsIntro}
          />
          <div className={cn("mt-8 sm:mt-10", pastRoles && "pl-9")}>
            {/* Slider: 2 cards at a time from md up, 1 on phones; moves one card per step. */}
            <CardSlider
              labels={slider}
              visible={{ base: 1, md: 2 }}
              items={publications.map((paper) => (
                <Card
                  key={paper.href}
                  className="flex h-full w-full flex-col p-7 transition-colors duration-200 hover:border-border-strong motion-reduce:transition-none"
                >
                  <IconTile>
                    <FileText className="size-5" aria-hidden="true" />
                  </IconTile>
                  <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-accent-text">
                    {paper.venueFull ? (
                      <abbr
                        title={paper.venueFull}
                        className="cursor-help no-underline decoration-dotted underline-offset-4 hover:underline"
                      >
                        {paper.venue}
                      </abbr>
                    ) : (
                      paper.venue
                    )}{" "}
                    · {paper.year}
                  </p>
                  <h4 className="mt-2.5 font-heading text-[18px] font-semibold leading-[1.35] text-foreground">
                    {paper.title}
                  </h4>
                  <p className="mt-3 text-[15px] leading-[1.65] text-muted">
                    {paper.takeaway}
                  </p>
                  <a
                    href={paper.href}
                    {...newTabProps}
                    className="mt-auto inline-flex items-center gap-1.5 self-start rounded-pill pt-5 text-[14px] font-semibold text-accent-text underline-offset-4 transition-colors hover:underline active:opacity-80"
                  >
                    {readPaperLabel}
                    <ArrowRight className="size-4" aria-hidden="true" />
                    <span className="sr-only">
                      : {paper.title} {site.labels.opensInNewTab}
                    </span>
                  </a>
                </Card>
              ))}
            />
          </div>
        </section>
      )}
    </Section>
  );
}
