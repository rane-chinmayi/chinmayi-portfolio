import { ArrowRight } from "lucide-react";
import Card from "@/components/ui/Card";
import Emoji from "@/components/ui/Emoji";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import { site } from "@/content/site";
import { reveal } from "@/lib/reveal";

/** Who I Help: four audience cards (emoji tile, title, description). Emoji icons by design. */
export default function WhoIHelp() {
  const { items, emailLabel, notSure } = site.whoIHelp;

  return (
    <Section id="who-i-help">
      <SectionHeader id="who-i-help" {...site.sections.whoIHelp} />

      <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((item, index) => (
          <li key={item.title} {...reveal(index, 4)}>
            <Card className="flex h-full flex-col p-6 transition-colors duration-200 hover:border-border-strong motion-reduce:transition-none sm:p-8">
              <span className="flex size-12 items-center justify-center rounded-[14px] border border-accent/35 bg-accent/15 text-[24px]">
                <Emoji>{item.icon}</Emoji>
              </span>
              <h3 className="mt-5 font-heading text-[19px] font-semibold leading-[1.3] text-heading">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.65] text-muted">{item.description}</p>
              <a
                href={item.emailHref}
                aria-label={item.emailAria}
                className="group/mail mt-auto inline-flex items-center gap-1.5 self-start rounded-pill pt-5 text-[15px] font-semibold text-accent-text underline-offset-4 transition-colors hover:underline active:opacity-80"
              >
                {emailLabel}
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover/mail:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover/mail:translate-x-0"
                  aria-hidden="true"
                />
              </a>
            </Card>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-center text-[15px] text-muted" {...reveal()}>
        {notSure}{" "}
        <a
          href={site.links.emailHref}
          className="font-medium text-accent-text underline decoration-accent-text/40 underline-offset-4 transition-colors hover:decoration-accent-text"
        >
          {site.links.email}
        </a>
      </p>
    </Section>
  );
}
