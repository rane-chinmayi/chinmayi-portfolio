import { ArrowRight } from "lucide-react";
import Card from "@/components/ui/Card";
import SocialIcon from "@/components/ui/SocialIcon";
import { site } from "@/content/site";

/** MDX: compact card linking to the post on LinkedIn (new tab). */
export default function LinkedInPost({ href, label }: { href: string; label: string }) {
  return (
    <Card
      href={href}
      newTab
      className="my-8 flex items-center gap-4 p-5 transition-colors hover:border-border-strong motion-reduce:transition-none"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-accent/35 bg-accent/15 text-accent-text">
        <SocialIcon kind="linkedin" className="size-5" />
      </span>
      <span className="min-w-0">
        <span className="block font-heading text-[16px] font-semibold leading-snug text-foreground">
          {label}
        </span>
        <span className="mt-1 flex items-center gap-1.5 text-[14px] font-semibold text-accent-text">
          {site.writing.page.linkedinCta}
          <ArrowRight className="size-4" aria-hidden="true" />
          <span className="sr-only">{site.labels.opensInNewTab}</span>
        </span>
      </span>
    </Card>
  );
}
