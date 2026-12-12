import { ArrowRight } from "lucide-react";
import NewsletterForm from "@/components/forms/NewsletterForm";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import ProfileCard from "@/components/ui/ProfileCard";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import PostList from "@/components/writing/PostList";
import { site } from "@/content/site";
import { getAllPosts } from "@/lib/writing";
import { reveal } from "@/lib/reveal";

export default function Writing() {
  const { newsletter, followCta, viewAllLabel } = site.writing;
  const newsletterOn = site.features.newsletter;

  return (
    <Section id="writing">
      <SectionHeader id="writing" {...site.sections.writing} />

      <PostList posts={getAllPosts()} />

      <div className="mt-8 flex justify-center" {...reveal()}>
        <Button href="/writing" variant="outline" size="md">
          {viewAllLabel}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </div>

      {newsletterOn ? (
        /* Newsletter band */
        <Card
          className="mt-5 flex flex-wrap items-center justify-between gap-6 bg-band-glow px-6 py-8 sm:px-10 sm:py-9"
          {...reveal()}
        >
          <div className="min-w-0 flex-1 basis-[380px]">
            <h3 className="mb-2 font-heading text-[24px] font-bold text-foreground">
              {newsletter.heading}
            </h3>
            <p className="text-[15px] text-muted">{newsletter.subline}</p>
          </div>
          <div className="min-w-0 flex-1 basis-[400px]">
            <NewsletterForm config={newsletter} />
          </div>
        </Card>
      ) : (
        /* Shown only while the newsletter feature is off. */
        <div className="mt-10 text-center" {...reveal()}>
          <p className="mx-auto max-w-[520px] text-[15px] text-muted">
            {followCta.line}
          </p>
          <div className="mt-6">
            <ProfileCard
              {...followCta.profile}
              href={site.links.linkedin}
            />
          </div>
        </div>
      )}
    </Section>
  );
}
