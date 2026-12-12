import { Check, Sparkles } from "lucide-react";
import type { CSSProperties } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Chip from "@/components/ui/Chip";
import Eyebrow from "@/components/ui/Eyebrow";
import RichText from "@/components/ui/RichText";
import Section from "@/components/ui/Section";
import SocialIcon from "@/components/ui/SocialIcon";
import TypewriterText from "@/components/ui/TypewriterText";
import { heroChips, site } from "@/content/site";

const iconLinkClass =
  "flex size-[42px] items-center justify-center rounded-pill border border-border-chip text-muted transition-colors duration-200 hover:border-accent-text hover:text-accent-text active:bg-fill-soft motion-reduce:transition-none";

/** Position in the staggered load-in (90ms apart, see .hero-in in globals.css). */
const step = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Hero() {
  const { hero, links, labels } = site;

  return (
    <Section
      id="top"
      labelledBy="hero-title"
      padding="none"
      className="pb-24 pt-32 sm:pt-40 lg:pb-28 lg:pt-[182px]"
    >
      <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div>
          <div className="hero-in" style={step(0)}>
            <Eyebrow>
              <Sparkles className="size-3.5 text-accent-text" aria-hidden="true" />
              {hero.eyebrow}
            </Eyebrow>
          </div>

          <p className="hero-in mb-1 mt-7 text-[26px] text-muted" style={step(1)}>{hero.greeting}</p>
          <h1
            id="hero-title"
            className="hero-in m-0 font-heading text-display text-heading"
            style={step(2)}
          >
            {hero.name}
          </h1>
          <p className="hero-in mt-3.5 font-heading text-tagline text-accent-text" style={step(3)}>
            <TypewriterText
              texts={hero.rotatingTaglines}
              cursorClassName="font-normal text-foreground"
            />
          </p>

          <p className="hero-in mt-6 max-w-[600px] text-[18px] leading-[1.65] text-muted" style={step(4)}>
            <RichText value={hero.bio} />
          </p>

          <div className="hero-in mt-8 flex flex-wrap gap-3.5" style={step(5)}>
            <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
            <Button href={hero.secondaryCta.href} variant="secondary">
              {hero.secondaryCta.label}
            </Button>
          </div>

          {site.features.heroChips && (
          <ul className="hero-in mt-7 flex flex-wrap gap-2.5" style={step(6)}>
            {heroChips().map((chip) => (
              <li key={chip}>
                <Chip tone="muted">
                  {chip === hero.chips[0] ? (
                    <span className="avail-dot" aria-hidden="true" />
                  ) : (
                    <Check className="size-3.5 text-accent-text" aria-hidden="true" />
                  )}
                  {chip}
                </Chip>
              </li>
            ))}
          </ul>
          )}

          <div className="hero-in mt-7 flex items-center gap-4 text-[12px] font-semibold uppercase tracking-eyebrow text-muted" style={step(7)}>
            <span>{hero.connectLabel}</span>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${labels.linkedin} ${labels.opensInNewTab}`}
              className={iconLinkClass}
            >
              <SocialIcon kind="linkedin" className="size-[18px]" />
            </a>
            <a
              href={links.emailHref}
              aria-label={labels.email}
              className={iconLinkClass}
            >
              <SocialIcon kind="email" className="size-[18px]" />
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[380px]">
          <Card edge="raised" className="hero-photo p-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-inner bg-surface-solid">
              <Image
                src={hero.photo.src}
                alt={hero.photo.alt}
                fill
                sizes="(min-width: 420px) 356px, calc(100vw - 72px)"
                className="object-cover"
                style={{ objectPosition: hero.photo.objectPosition }}
                priority
              />
            </div>
          </Card>

          {/* Floating badges. Offsets are smaller on phones so they stay inside the viewport. */}
          <div className="hero-badge-in absolute -left-4 bottom-14 sm:-left-9">
          <Card
            surface="solid"
            className="hero-float animate-float flex items-center gap-3 px-[18px] py-3.5"
          >
            <span className="font-heading text-[26px] font-extrabold text-accent-text">
              {hero.statBadge.value}
            </span>
            <span className="text-[13px] leading-[1.3] text-muted">
              {hero.statBadge.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
          </Card>
          </div>

          <div className="hero-badge-in absolute -right-3 top-10 sm:-right-6">
          <Card
            surface="solid"
            className="hero-float animate-float-alt px-4 py-3 text-[13px] font-semibold"
          >
            <span className="text-accent-text">{hero.awardBadge.value}</span>{" "}
            {hero.awardBadge.label}
          </Card>
          </div>
        </div>
      </div>
    </Section>
  );
}
