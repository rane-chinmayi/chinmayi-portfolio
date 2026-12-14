import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Expertise from "@/components/sections/Expertise";
import Journey from "@/components/sections/Journey";
import Hero from "@/components/sections/Hero";
import HowIThink from "@/components/sections/HowIThink";
import Offers from "@/components/sections/Offers";
import Testimonials from "@/components/sections/Testimonials";
import WorkedWith from "@/components/sections/WorkedWith";
import Work from "@/components/sections/Work";
import Writing from "@/components/sections/Writing";
import Advisory from "@/components/sections/Advisory";
import WhoIHelp from "@/components/sections/WhoIHelp";
import JsonLd from "@/components/ui/JsonLd";
import { site } from "@/content/site";
import { personJsonLd } from "@/lib/structured-data";

export default function Home() {
  return (
    <>
      <JsonLd data={personJsonLd()} />
      <Hero />
      <About />
      <Journey />
      {site.features.expertise && <Expertise />}
      <HowIThink />
      <Work />
      <Experience />
      <Writing />
      {site.features.whoIHelp && <WhoIHelp />}
      {site.features.advisory && <Advisory />}
      {site.features.offers && <Offers />}
      <WorkedWith />
      <Testimonials />
      <Contact />
    </>
  );
}
