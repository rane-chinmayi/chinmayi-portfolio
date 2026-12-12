export interface LinkItem {
  label: string;
  href: string;
}

/** A header nav link. With `feature` set it is shown only while that flag is on. */
export interface NavItem extends LinkItem {
  feature?: keyof FeatureFlags;
  /** Extra section ids that highlight this link while in view (besides the href's own). */
  alsoIds?: string[];
}

/**
 * Text with inline emphasis: plain strings and `{ em }` runs.
 * e.g. ["moved toward the ", { em: "why" }, " behind what we build."]
 */
export type RichTextContent = Array<string | { em: string }>;

/** Heading block shown at the top of a homepage section. */
export interface SectionIntro {
  eyebrow?: string;
  title: string;
  lead?: string;
}

export type SectionKey =
  | "about"
  | "journey"
  | "whoIHelp"
  | "advisory"
  | "expertise"
  | "howIThink"
  | "work"
  | "experience"
  | "writing"
  | "offers"
  | "testimonials"
  | "contact";

/** One thing that happened in a year of the Career Journey. */
export interface JourneyMilestone {
  /** Role or event, e.g. "Started BTech". */
  label: string;
  /** Organisation, shown as "@ org". Optional. */
  org?: string;
  /** Logo under /public (shown on a white tile). Without one, a document icon is used. */
  logo?: string;
  /** Alt text of the logo (the full organisation name), since `org` may be a short form. */
  logoAlt?: string;
}

/** An organisation in the "Who I've worked with" logo strip. */
export interface WorkedWithItem {
  name: string;
  /** Logo in /public, shown on a white tile (see scripts/make-transparent-logos.py). */
  logo: string;
  /** Logo only: the name is not shown (it is still the alt text). */
  hideName?: boolean;
  /** Optional: makes the logo a link (new tab). */
  url?: string;
}

/** A logo tile in a year's logo row. */
export interface JourneyLogo {
  src: string;
  alt: string;
}

export interface JourneyStep {
  /** Shown in the year pill, e.g. "2019". */
  year: string;
  /**
   * Optional. When set, this year's logo row shows exactly these logos (and the
   * milestone lines show none of their own), so a year can list more milestones
   * than logos. When omitted, each milestone's own `logo` is used.
   */
  logos?: JourneyLogo[];
  milestones: JourneyMilestone[];
}

export interface JourneyContent {
  /** Chronological; the last node ("Present") is added by the section from `presentLabel`. */
  steps: JourneyStep[];
  /** Label of the final, highlighted node. */
  presentLabel: string;
  /** Prefix before an organisation, e.g. "@". */
  atLabel: string;
}

/** Emoji + title + description card (Who I Help). */
export interface AudienceItem {
  /** Decorative emoji (rendered aria-hidden). */
  icon: string;
  title: string;
  description: string;
}

/** A Who I Help card: audience + a pre-filled "Email me" link. */
export interface WhoIHelpItem extends AudienceItem {
  /** mailto: link with a URL-encoded subject. */
  emailHref: string;
  /** Accessible name of the email link. */
  emailAria: string;
}

/** A large advisory/mentorship card with chips and a booking button. */
export interface AdvisoryItem extends AudienceItem {
  chips: string[];
  cta: { label: string; href: string };
}

export interface HeroContent {
  eyebrow: string;
  greeting: string;
  name: string;
  /** Typewriter sentences, in order. The first is also the static/SSR text. */
  rotatingTaglines: string[];
  bio: RichTextContent;
  primaryCta: LinkItem;
  secondaryCta: LinkItem;
  /** Chips that are always shown. */
  chips: string[];
  /** Last chip while the newsletter feature is on. */
  newsletterChip: string;
  /** Last chip while the newsletter feature is off. */
  writingChip: string;
  connectLabel: string;
  photo: { src: string; alt: string; objectPosition: string };
  /** Floating card, bottom-left of the photo. `lines` are stacked. */
  statBadge: { value: string; lines: string[] };
  /** Floating card, top-right of the photo. */
  awardBadge: { value: string; label: string };
}

export interface StatItem {
  value: string;
  label: string;
}

export interface AboutContent {
  paragraphs: RichTextContent[];
  stats: StatItem[];
}

export type ExpertiseIcon = "search" | "sparkles" | "code" | "chart";

export interface ExpertiseItem {
  icon: ExpertiseIcon;
  title: string;
  description: string;
  chips: string[];
}

export type PrincipleIcon =
  | "target"
  | "trending-up"
  | "refresh"
  | "shield"
  | "scale"
  | "filter";

/** One column of the "My Toolkit" block under How I Think. */
export interface ToolkitCategory {
  /** Decorative emoji before the name (aria-hidden). */
  emoji: string;
  name: string;
  tools: string[];
}

export interface ToolkitContent {
  /** Centred uppercase label (an h3). */
  label: string;
  categories: ToolkitCategory[];
}

/** One "How I Think" principle (a node on the homepage timeline). */
export interface PrincipleItem {
  /** Badge text, e.g. "01". Decorative: the list order already numbers them. */
  number: string;
  icon: PrincipleIcon;
  title: string;
  description: string;
}

/** One key result, shown as a stat card and (the first) as a card's outcome line. */
export interface WorkMetric {
  value: string;
  label: string;
}

/** An outbound link on a case study (live demo, dashboard, sheet...). */
export interface WorkLink {
  label: string;
  href: string;
}

/**
 * Frontmatter of content/work/<slug>.mdx. Every field is required; lib/work.ts
 * validates this at build time and fails with the file name and field.
 */
export interface WorkFrontmatter {
  title: string;
  /** URL segment: /work/[slug]. Must match the file name. */
  slug: string;
  summary: string;
  /** Chip text, e.g. "AI Product · RAG". */
  category: string;
  role: string;
  timeline: string;
  tools: string[];
  tags: string[];
  /**
   * Optional, default true. `false` hides the case study everywhere: homepage, /work,
   * "Next case study", sitemap, JSON-LD, and its page (404). Filtered in lib/work.ts.
   */
  published?: boolean;
  /** Shown in the homepage Work section. */
  featured: boolean;
  /** Sort order (ascending) on /work, the homepage and "Next case study". */
  order: number;
  /** At least one. The first is the card's outcome line. */
  metrics: WorkMetric[];
  /** May be empty (the links row is then hidden). */
  links: WorkLink[];
}

/** A case study: validated frontmatter plus the raw MDX body. */
export interface WorkItem extends WorkFrontmatter {
  body: string;
}

export interface WorkContent {
  /** Outline button under the homepage grid. */
  /** Pill that follows the mouse over a case-study card (decorative). */
  cursorLabel: string;
  viewAllLabel: string;
  /** Text after the name on a case study's share image. */
  ogFooter: string;
  /** Heading block of the /work index page. */
  index: Required<SectionIntro>;
  /** Strings on the case-study page. */
  page: {
    backLabel: string;
    roleLabel: string;
    timelineLabel: string;
    toolsLabel: string;
    metricsLabel: string;
    nextLabel: string;
    ctaTitle: string;
    /** Accessible name of a scrollable table in the article body. */
    tableLabel: string;
  };
}

export interface RoleItem {
  title: string;
  company: string;
  location: string;
  /** Display string, e.g. "May 2025 – Present". */
  dates: string;
  /** Optional one-line italic context: what the product or project is. */
  context?: string;
  bullets: string[];
  /** Metric + explanation lines (mini stat blocks). When set they are shown instead of `bullets`. */
  outcomes?: Array<{ metric: string; text: string }>;
  /** The current role gets a solid accent timeline dot. */
  current?: boolean;
  /** Organisation logo under /public. Optional: a role without one renders with no gap. */
  logo?: string;
  logoAlt?: string;
}

export interface EducationItem {
  degree: string;
  /** e.g. "Aug 2022 – May 2024". */
  dates: string;
  /** School, department and country on one line. */
  school: string;
  location?: string;
  /** e.g. "3.83 / 4.0". */
  gpa: string;
  /** e.g. "Distinction". Optional. */
  gpaNote?: string;
  /** Logo under /public, shown on a white tile. */
  logo: string;
  logoAlt: string;
  highlights: string[];
}

export interface PublicationItem {
  title: string;
  /** Conference or journal name, e.g. "ICCICT". Shown as "<venue> <year>". */
  venue: string;
  /** Full venue name, for the tooltip and structured data. Optional. */
  venueFull?: string;
  year: string;
  /** One line on what the paper taught or shaped. */
  takeaway: string;
  /** Link to the paper (opens in a new tab). */
  href: string;
  /** Publisher for structured data, e.g. "IEEE". */
  publisher?: string;
  /** Placeholder not filled in yet: never rendered, never in structured data. */
  draft?: boolean;
}

/** Accessible text for a CardSlider. `{n}`, `{total}`, `{from}` and `{to}` are filled in. */
export interface SliderLabels {
  /** aria-label of the carousel region. */
  region: string;
  previous: string;
  next: string;
  /** Dot button, e.g. "Go to publication {n}". */
  goTo: string;
  /** Each slide, e.g. "{n} of {total}". */
  slide: string;
  /** Live announcement when two or more cards show, e.g. "Showing publications {from}–{to} of {total}". */
  showingRange: string;
  /** Live announcement when one card shows. */
  showingOne: string;
}

export interface ExperienceContent {
  roles: RoleItem[];
  /** Small line under the current-role card; `linkLabel` links to the resume PDF. */
  earlierRoles: { before: string; linkLabel: string; after: string };
  /** Visually hidden heading for the education cards. */
  /** Sub-section header above the education cards. */
  educationIntro: SectionIntro;
  education: EducationItem[];
  /** Label of the GPA pill, e.g. "GPA". */
  gpaLabel: string;
  /** Small heading above each card's highlights. */
  highlightsLabel: string;
  /** Visible h3 above the publication cards (anchor: #publications). */
  /** Sub-section header above the publications slider. */
  publicationsIntro: SectionIntro;
  readPaperLabel: string;
  publications: PublicationItem[];
  /** Labels for the publications slider. */
  slider: SliderLabels;
}

/** Frontmatter of a post in content/writing/<slug>.mdx (validated by lib/writing.ts). */
export interface PostFrontmatter {
  title: string;
  slug: string;
  summary: string;
  /** Chip text, e.g. "Carousel". */
  type: string;
  /** Series name, shown as a chip on the article, e.g. "AI Agents, Simplified". */
  series: string;
  /** ISO date (YYYY-MM-DD); "" until set, and then not shown. */
  date: string;
  readingTime: string;
  tags: string[];
  linkedinUrl: string;
  /** Optional attribution line shown at the end of the article. */
  credit?: string;
  order: number;
}

export interface PostItem extends PostFrontmatter {
  /** MDX body. */
  body: string;
}

export interface NewsletterContent {
  /** Which email service handles signups. null until one is chosen. */
  provider: string | null;
  /** Form POST endpoint. Empty = "launching soon" message, nothing is submitted. */
  actionUrl: string;
  heading: string;
  subline: string;
  emailLabel: string;
  emailPlaceholder: string;
  submitLabel: string;
  invalidMessage: string;
  unavailableMessage: string;
}

/** The LinkedIn profile card under the Writing posts (link: site.links.linkedin). */
export interface ProfileCardContent {
  name: string;
  tagline: string;
  /** Label of the "Follow" pill (shown after a plus icon). */
  buttonLabel: string;
  /** Accessible name of the whole card link. */
  ariaLabel: string;
  /** Avatar image in /public: a square, face-centred crop (decorative, alt is empty). */
  photo: string;
}

export interface WritingContent {
  readLabel: string;
  viewAllLabel: string;
  /** Strings on /writing/[slug] and /writing. */
  page: {
    backLabel: string;
    /** Between the author and the reading time, e.g. "Chinmayi Rane · 6 min read". */
    keepReadingLabel: string;
    /** Line on the LinkedIn card inside an article. */
    linkedinCta: string;
    ogFooter: string;
  };
  newsletter: NewsletterContent;
  /** Shown instead of the newsletter band while the newsletter feature is off. */
  followCta: { line: string; profile: ProfileCardContent };
}

export interface OfferItem {
  kind: "course" | "template" | "mentorship";
  chip: string;
  title: string;
  description: string;
  /** Shown in the bottom row instead of `status` once you set it. */
  price?: string;
  /** Bottom-row text while there is no price, e.g. "Waitlist open". */
  status?: string;
  /** The button is hidden until `href` is set. */
  cta?: {
    label: string;
    href?: string;
    /** Used instead of `href` while the newsletter feature is off. */
    hrefNoNewsletter?: string;
  };
  /** Stronger border + full-width primary button (the featured offer). */
  featured?: boolean;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  /** Small muted line under the role, e.g. "LinkedIn recommendation · April 2024". */
  context?: string;
  /** Makes the name a link (opens in a new tab). */
  linkedin?: string;
  /** Avatar image in /public. Without it, the initials circle is shown. */
  photo?: string;
  initials: string;
}

/** Contact copy. Icons are emoji strings (decorative, aria-hidden when rendered). */
export interface ContactContent {
  emailLabel: string;
  emailIcon: string;
  linkedinLabel: string;
  linkedinIcon: string;
  resumeLabel: string;
  resumeIcon: string;
  /** "<icon> <prefix> <place>": the place is shown bold. */
  location: { icon: string; prefix: string; place: string };
  /** `dot`: show the pulsing green "available" dot instead of the emoji. */
  chips: Array<{ icon: string; label: string; dot?: boolean }>;
}

export interface FeatureFlags {
  /** Newsletter signup (band, newsletter card, hero chip, offer links). */
  newsletter: boolean;
  /** The Offers section (courses, templates, mentorship) and its nav link. */
  offers: boolean;
  /** The Expertise section ("How I Build Products") and its nav link. */
  expertise: boolean;
  /** The Who I Help section (no nav link of its own). */
  whoIHelp: boolean;
  /** The Advisory & Mentorship section and its nav link. */
  advisory: boolean;
  /** The two pills under the hero buttons. */
  heroChips: boolean;
  /** The three pills at the end of the Contact section. */
  contactChips: boolean;
  /** Older role cards (and the timeline) in the Experience section; the current role always shows. */
  pastRoles: boolean;
  /** The Education block (heading + cards) and its nav link. */
  education: boolean;
}

export interface SeoContent {
  keywords: string[];
  /** Browser UI colour. Mirror of --bg in app/globals.css. */
  themeColor: string;
  /** Open Graph locale. */
  locale: string;
  ogImageAlt: string;
  jobTitle: string;
  knowsAbout: string[];
  alumniOf: string[];
}

export interface NotFoundContent {
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
}

export interface SiteContent {
  workedWith: {
    title: string;
    ariaLabel: string;
    items: WorkedWithItem[];
  };
  name: string;
  /** Used in the header wordmark. */
  shortName: string;
  tagline: string;
  /** Page <title>. */
  title: string;
  /** Meta description. */
  description: string;
  nav: NavItem[];
  links: {
    linkedin: string;
    email: string;
    emailHref: string;
    /** Static file in /public. */
    resume: string;
    /** Suggested filename when the resume is downloaded. */
    resumeFilename: string;
  };
  footer: string;
  /** Accessible labels and short UI strings. */
  labels: {
    skipToContent: string;
    primaryNav: string;
    mobileNav: string;
    openMenu: string;
    closeMenu: string;
    resume: string;
    linkedin: string;
    email: string;
    opensInNewTab: string;
  };
  features: FeatureFlags;
  seo: SeoContent;
  notFound: NotFoundContent;
  /** Static paths listed in sitemap.xml. Case-study pages are added from content/work. */
  publishedRoutes: string[];
  hero: HeroContent;
  about: AboutContent;
  expertise: { items: ExpertiseItem[] };
  howIThink: { items: PrincipleItem[] };
  journey: JourneyContent;
  whoIHelp: {
    items: WhoIHelpItem[];
    emailLabel: string;
    /** Line under the cards; the address after it is a mailto link. */
    notSure: string;
  };
  advisory: { items: AdvisoryItem[] };
  toolkit: ToolkitContent;
  work: WorkContent;
  experience: ExperienceContent;
  writing: WritingContent;
  offers: { items: OfferItem[] };
  testimonials: {
    items: TestimonialItem[];
    /** Toggle labels for quotes longer than two lines. */
    readMoreLabel: string;
    showLessLabel: string;
  };
  contact: ContactContent;
  sections: Record<SectionKey, SectionIntro>;
}
