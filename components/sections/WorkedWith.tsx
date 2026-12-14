import LogoMarquee from "@/components/ui/LogoMarquee";
import SectionHeader from "@/components/ui/SectionHeader";
import Container from "@/components/ui/Container";
import { site } from "@/content/site";

/** "Where I've made an impact": a full-bleed, slowly scrolling strip of organisation logos. */
export default function WorkedWith() {
  const { title, ariaLabel, items } = site.workedWith;

  return (
    <section id="impact" aria-label={ariaLabel} className="pb-24">
      <Container>
        <SectionHeader id="impact" size="sub" title={title} />
      </Container>
      <Container className="mt-12">
        <LogoMarquee items={items} />
      </Container>
    </section>
  );
}
