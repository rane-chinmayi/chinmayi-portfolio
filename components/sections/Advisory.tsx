import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Emoji from "@/components/ui/Emoji";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import { site } from "@/content/site";
import { reveal } from "@/lib/reveal";

/** Advisory & Mentorship: two large cards with chips and a booking button pinned to the bottom. */
export default function Advisory() {
  const { items } = site.advisory;

  return (
    <Section id="advisory">
      <SectionHeader id="advisory" {...site.sections.advisory} />

      <ul className="mt-12 grid gap-6 md:grid-cols-2">
        {items.map((item, index) => (
          <li key={item.title} {...reveal(index, 2)}>
            <Card className="flex h-full flex-col p-6 transition-colors duration-200 hover:border-border-strong motion-reduce:transition-none sm:p-10">
              <span className="flex size-14 items-center justify-center rounded-[16px] border border-accent/35 bg-accent/15 text-[28px]">
                <Emoji>{item.icon}</Emoji>
              </span>
              <h3 className="mt-6 font-heading text-[24px] font-semibold leading-[1.25] text-heading">
                {item.title}
              </h3>
              <p className="mt-3 text-[16px] leading-[1.65] text-muted">{item.description}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {item.chips.map((chip) => (
                  <li
                    key={chip}
                    className="rounded-pill border border-accent/35 bg-accent/15 px-3.5 py-1.5 text-[13px] font-medium leading-[1.4] text-accent-text"
                  >
                    {chip}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Button href={item.cta.href}>{item.cta.label}</Button>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
