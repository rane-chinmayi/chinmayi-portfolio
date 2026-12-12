import type { LinkItem, OfferItem, SiteContent } from "./types";

/**
 * Single source of truth for site copy and links.
 * Components import from here; they do not hard-code text or URLs.
 */
export const site: SiteContent = {
  name: "Chinmayi Rane",
  shortName: "Chinmayi",
  tagline: "AI × Product, made simple.",
  title: "Chinmayi Rane — AI Product Manager",
  description:
    "AI Product Manager turning messy problems into simple AI products. Writing on applied AI for PMs and founders.",

  nav: [
    // In page order. Each href is "/#<section id>" (see app/page.tsx).
    { label: "About", href: "/#about" },
    { label: "Journey", href: "/#journey" },
    // Hidden with the Expertise section while features.expertise is false (see navLinks()).
    { label: "Expertise", href: "/#expertise", feature: "expertise" },
    // The Toolkit block lives inside How I Think, so it highlights this link too.
    { label: "How I Think", href: "/#how-i-think", alsoIds: ["toolkit"] },
    { label: "Work", href: "/#work" },
    // "What I'm doing now"; the Publications block sits under it and highlights it too.
    { label: "Now", href: "/#experience", alsoIds: ["publications"] },
    // Hidden while features.education is false.
    { label: "Education", href: "/#education", feature: "education" },
    { label: "Writing", href: "/#writing" },
    // Hidden with the Offers section while features.offers is false (see navLinks()).
    { label: "Courses", href: "/#offers", feature: "offers" },
    // Who I Help has no link of its own: while it is in view this one is highlighted.
    { label: "Advisory", href: "/#advisory", feature: "advisory", alsoIds: ["who-i-help"] },
    { label: "Contact", href: "/#contact" },
  ],

  links: {
    linkedin: "https://www.linkedin.com/in/chinmayi-rane/",
    email: "chinmayi.m.rane@gmail.com",
    emailHref: "mailto:chinmayi.m.rane@gmail.com",
    // TODO(chinmayi): add the PDF at public/Chinmayi-Rane-Resume.pdf (the Resume
    // and "Download Resume" links 404 until it exists).
    resume: "/Chinmayi-Rane-Resume.pdf",
    resumeFilename: "Chinmayi-Rane-Resume.pdf",
  },

  footer: "© 2026 Chinmayi Rane · AI × Product, made simple.",

  labels: {
    skipToContent: "Skip to content",
    primaryNav: "Primary",
    mobileNav: "Mobile",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    resume: "Resume",
    linkedin: "LinkedIn",
    email: "Email",
    opensInNewTab: "(opens in a new tab)",
  },

  /**
   * Feature flags. Turned-off features are hidden, not deleted: all the code
   * stays, so flipping a flag restores the behaviour exactly.
   *
   * newsletter: set to true once an email provider is connected. Before you
   * flip it: set `writing.newsletter.provider` and `actionUrl` (see the TODO
   * there) and, if you like, replace the "Newsletter" post card with the real
   * latest issue. While false: no signup band, no Newsletter card, the hero
   * chip says "Writing on applied AI for PMs", the Writing section shows a
   * LinkedIn profile card (follow call to action), and the course/template offer
   * buttons email you instead of pointing at the signup form.
   *
   * offers: set to true to bring back the "Courses, Templates & Mentorship"
   * section (id offers) and the "Courses" link in the header (desktop and
   * mobile). While false, neither renders and nothing links to #offers. The
   * section's code, components, types and content (`offers`, `sections.offers`)
   * are all kept, so flipping the flag restores it exactly. Before turning it
   * on, work through the TODO(chinmayi) notes on the offers below (names,
   * prices, waitlist / purchase links).
   *
   * expertise: set to true to bring back the "How I Build Products" section
   * (id expertise) and the "Expertise" link in the header (desktop and mobile).
   * While false, neither renders and nothing links to #expertise. The section's
   * code, components, types and content (`expertise`, `sections.expertise`) are
   * all kept, so flipping the flag restores it exactly.
   */
  features: {
    newsletter: false,
    offers: false,
    expertise: false,
    whoIHelp: true,
    advisory: false,
    heroChips: false,
    contactChips: false,
    pastRoles: false,
    education: false,
  },

  seo: {
    keywords: [
      "AI product manager",
      "AI product management",
      "product manager Mumbai",
      "generative AI",
      "agentic AI",
      "NLP",
      "product strategy",
      "0 to 1 products",
      "Chinmayi Rane",
    ],
    // Mirror of --bg in app/globals.css (#08080B). Keep in sync.
    themeColor: "#08080B",
    locale: "en_GB",
    ogImageAlt:
      "Chinmayi Rane. AI × Product, made simple. AI Product Manager, Mumbai, India.",
    jobTitle: "AI Product Manager",
    knowsAbout: [
      "AI product management",
      "Generative AI",
      "NLP",
      "Product strategy",
    ],
    alumniOf: ["Oklahoma State University", "Sardar Patel Institute of Technology"],
  },

  notFound: {
    eyebrow: "404",
    title: "This page is still in the prototype stage.",
    body: "The page you're looking for doesn't exist (yet). Let's get you back to the good stuff.",
    cta: "Back to home",
  },

  // Static paths listed in sitemap.xml; only list pages that actually render.
  // /work/[slug] pages are added automatically from content/work (app/sitemap.ts).
  // Add "/writing" etc. here once those pages exist.
  publishedRoutes: ["/", "/work", "/writing"],

  hero: {
    eyebrow: "AI × Product, made simple",
    greeting: "Hi, I'm",
    name: "Chinmayi Rane.",
    rotatingTaglines: [
      "I turn messy problems into simple AI products.",
      "I build AI products people actually use.",
      "I explain AI in plain language.",
      "I take products from 0→1.",
    ],
    bio: [
      "AI Product Manager who started in electronics engineering and moved toward the ",
      { em: "why" },
      " behind what we build. I ship AI platforms, write about applied AI for PMs and founders, and teach what I learn along the way.",
    ],
    primaryCta: { label: "View My Work", href: "/#work" },
    secondaryCta: { label: "Get In Touch", href: "/#contact" },
    chips: ["Open to AI PM roles"],
    newsletterChip: "Weekly newsletter on applied AI",
    writingChip: "Writing on applied AI for PMs",
    connectLabel: "Connect",
    // The photo is 1066×1091 (about square) in a 4:5 frame, so object-fit: cover
    // fits the full height and trims ~18% of the width. 82% horizontally centres
    // the head and hair in that crop (face centre sits at ~55% of the image); the
    // vertical position has no effect because the whole height is shown.
    photo: { src: "/photo.jpg", alt: "Chinmayi Rane", objectPosition: "82% center" },
    statBadge: { value: "30+", lines: ["daily users on", "my latest product"] },
    awardBadge: { value: "3×", label: "IEEE publications" },
  },

  about: {
    paragraphs: [
      [
        "I graduated as an Electronics & Telecom engineer, built things close to the code, and realised I cared more about ",
        { em: "why" },
        " we build than how. Today I work where technology meets people: what problem does this solve, who benefits, and how do we know it's working?",
      ],
      [
        "I'm based in Mumbai, India. Alongside product work, I write about startups, growth and applied AI, focused on real decisions rather than theory.",
      ],
      [
        "Along the way: OSU President's Recognition Award, CIE Scholar (the only non-MBA recipient) and Grace Hopper Scholar.",
      ],
    ],
    stats: [
      { value: "30+", label: "Daily active users" },
      { value: "100+", label: "Customer interviews" },
      { value: "18.9K", label: "Records in my NLP pipeline" },
      { value: "3", label: "IEEE publications" },
    ],
  },

  expertise: {
    items: [
      {
        icon: "search",
        title: "Discovery & Strategy",
        description:
          "Customer interviews, on-site visits and competitive analysis that change what we build, like pivoting MSIS to a modular API architecture.",
        chips: [
          "User Research",
          "GTM Strategy",
          "Competitive Analysis",
          "Roadmapping",
        ],
      },
      {
        icon: "sparkles",
        title: "AI Product Development",
        description:
          "Technical PRDs and MCP-based architecture for AI layers, natural-language querying and copilot roadmaps that unblock engineering.",
        chips: ["Generative AI", "Agentic AI", "MCP Architecture", "NLP"],
      },
      {
        icon: "code",
        title: "Prototyping & Delivery",
        description:
          "AI-assisted prototypes clients can click through, cutting feedback cycles from weeks to two days, then shipping with Agile and UAT.",
        chips: ["Claude Code", "Lovable", "Figma", "UAT"],
      },
      {
        icon: "chart",
        title: "Data & Metrics",
        description:
          "Metrics definitions, funnels and scoring models that make decisions objective and auditable instead of gut calls.",
        chips: ["Python", "SQL", "Mixpanel", "Tableau"],
      },
    ],
  },

  journey: {
    atLabel: "@",
    presentLabel: "Present",
    steps: [
      {
        year: "2019",
        milestones: [
          { label: "Started BTech", org: "SPIT Mumbai", logo: "/logos/spit.png", logoAlt: "SPIT Mumbai logo" },
        ],
      },
      { year: "2021", milestones: [{ label: "Published my first IEEE papers" }] },
      {
        year: "2022",
        // One logo for both milestones. (/logos/osu-innovation-foundation.png is kept, unused.)
        logos: [{ src: "/logos/osu.png", alt: "Oklahoma State University logo" }],
        milestones: [
          { label: "Started my Master's", org: "OSU" },
          { label: "Software Developer", org: "OSU Innovation Foundation" },
        ],
      },
      {
        year: "2023",
        milestones: [
          {
            label: "I-Corps Scholar",
            org: "NSF",
            logo: "/logos/nsf.png",
            logoAlt: "National Science Foundation logo",
          },
        ],
      },
      {
        year: "2024",
        milestones: [
          {
            label: "Completed my Master's · Research & Teaching Assistant",
            org: "OSU",
            logo: "/logos/osu.png",
            logoAlt: "Oklahoma State University logo",
          },
        ],
      },
      {
        year: "2025",
        milestones: [
          {
            label: "Founding Product Manager",
            org: "YPoint Combinator",
            logo: "/logos/ypoint-combinator.png",
            logoAlt: "YPoint Combinator logo",
          },
        ],
      },
    ],
  },

  workedWith: {
    title: "Who I've worked with",
    ariaLabel: "Organisations I've worked with",
    // Add more any time: the strip works with any number of logos.
    items: [
      { name: "YPoint Combinator", logo: "/logos/ypoint-combinator-transparent.png" },
      { name: "IIT Bombay", logo: "/logos/iitb.png" },
      { name: "Maker Bhavan Foundation", logo: "/logos/mbf-mark.png" },
      { name: "Oklahoma State University", logo: "/logos/osu-transparent.png" },
      { name: "National Science Foundation", logo: "/logos/nsf-transparent.png" },
      { name: "Apli AI", logo: "/logos/apli-transparent.png" },
      { name: "Bitgenie Research", logo: "/logos/bitgenie-transparent.png" },
      { name: "Municipal Corporation of Greater Mumbai", logo: "/logos/mcgm-transparent.png" },
      { name: "Graduate Leadership Association of Spears", logo: "/logos/glas-transparent.png" },
      { name: "International Student Organization, OSU", logo: "/logos/iso-osu-transparent.png" },
      // TODO(chinmayi): add VJTI Mumbai (last): save the logo as public/logos/vjti.png, run
      // `python scripts/make-transparent-logos.py`, then add
      // { name: "VJTI Mumbai", logo: "/logos/vjti-transparent.png" } here.
    ],
  },

  whoIHelp: {
    emailLabel: "Email me",
    notSure: "Not sure which fits? Just say hi:",
    items: [
      {
        icon: "🚀",
        emailHref: "mailto:chinmayi.m.rane@gmail.com?subject=Building%20an%20AI%20product%3A%20%5Byour%20company%5D",
        emailAria: "Email Chinmayi about building an AI product",
        title: "Startups & Founders",
        description:
          "Turning an AI idea into a scoped, testable MVP, with clickable prototypes in days, not months, so you learn what works before you build it.",
      },
      {
        icon: "🧠",
        emailHref: "mailto:chinmayi.m.rane@gmail.com?subject=AI%20adoption%3A%20%5Byour%20team%5D",
        emailAria: "Email Chinmayi about adopting AI in your team",
        title: "Teams Adopting AI",
        description:
          "Figuring out where AI actually helps: picking the right approach (RAG, agents, fine-tuning), defining evaluation metrics and designing for trust.",
      },
      {
        icon: "🎓",
        emailHref: "mailto:chinmayi.m.rane@gmail.com?subject=Breaking%20into%20product%20management",
        emailAria: "Email Chinmayi about breaking into product management",
        title: "Aspiring Product Managers",
        description:
          "Helping engineers, students and career switchers break into product, with honest advice from someone who made the same move.",
      },
      {
        icon: "🌏",
        emailHref: "mailto:chinmayi.m.rane@gmail.com?subject=Master%27s%20abroad%20to%20PM",
        emailAria: "Email Chinmayi about a master's abroad and a PM career",
        title: "International Students",
        description:
          "Navigating a master's abroad and turning it into a product career: choosing projects, building a portfolio and landing interviews.",
      },
    ],
  },

  advisory: {
    items: [
      {
        icon: "🚀",
        title: "AI Product Advisory",
        description:
          "For founders and small teams building with AI: from discovery and scoping to prototypes, specs and the metrics that prove it works.",
        chips: [
          "Problem Discovery",
          "AI Use-Case Scoping",
          "MVP Planning",
          "PRDs & Specs",
          "Rapid Prototyping",
          "RAG & LLM Product Design",
          "AI Evaluation & Metrics",
          "Funnel Analysis",
          "Experiment Design",
          "Go-to-Market Strategy",
        ],
        // TODO(chinmayi): replace with a Calendly/Topmate link.
        cta: {
          label: "Book a Discovery Call",
          href: "mailto:chinmayi.m.rane@gmail.com?subject=Discovery%20call",
        },
      },
      {
        icon: "🎯",
        title: "PM Career Mentorship",
        description:
          "For engineers, students and early-career PMs: practical guidance on breaking into product, building a portfolio and preparing for AI PM interviews.",
        chips: [
          "Resume Review",
          "LinkedIn Optimisation",
          "Portfolio Feedback",
          "Mock Interviews",
          "Product Case Practice",
          "Engineer → PM Transition",
          "AI PM Interview Prep",
          "MS Abroad → PM Roadmap",
        ],
        // TODO(chinmayi): replace with a booking link.
        cta: {
          label: "Book Mentorship",
          href: "mailto:chinmayi.m.rane@gmail.com?subject=Mentorship",
        },
      },
    ],
  },

  howIThink: {
    items: [
      {
        number: "01",
        icon: "target",
        title: "Why Before How",
        description:
          "I started as an engineer and realised I cared more about why we build than how. Every product I work on starts with the problem, the user and how we'll know it's working.",
      },
      {
        number: "02",
        icon: "trending-up",
        title: "Outcomes Over Output",
        description:
          "Shipping features isn't the goal. I define success metrics upfront, like time saved, adoption or completion rates, and judge the work by them.",
      },
      {
        number: "03",
        icon: "refresh",
        title: "Prototype to Learn",
        description:
          "A clickable prototype beats a static spec. Building fast with AI tools let me cut client feedback cycles from weeks to two days.",
      },
      {
        number: "04",
        icon: "shield",
        title: "Reliability Is a Feature",
        description:
          "When people depend on an AI system, a wrong answer is a real cost. I design for trust: grounded answers, sources and honest confidence scores.",
      },
      {
        number: "05",
        icon: "scale",
        title: "Make Decisions Auditable",
        description:
          "Gut calls don't scale. I turn judgement into transparent frameworks, from scoring models to cited AI answers, so anyone can see why a decision was made.",
      },
      {
        number: "06",
        icon: "filter",
        title: "Build Less, Validate More",
        description:
          "Adding scope before validating what exists is feature accumulation, not product thinking. I expand only when the data shows demand.",
      },
    ],
  },

  // Shown under the How I Think timeline (id toolkit).
  // TODO(chinmayi): adjust the tools in each category as your stack changes
  // (add, remove or rename freely; a new category is just another entry).
  // Emoji here use the system emoji font; the Contact section's are in the
  // Noto subset (see app/fonts/README.md).
  toolkit: {
    label: "My Toolkit",
    categories: [
      {
        emoji: "📁",
        name: "Product",
        tools: ["Jira", "Notion"],
      },
      {
        emoji: "🤖",
        name: "AI",
        tools: ["Claude", "Claude Code", "Gemini", "MCP", "FAISS"],
      },
      {
        emoji: "📊",
        name: "Analytics",
        tools: ["Mixpanel", "Looker Studio", "Tableau", "SQL"],
      },
      {
        emoji: "🎨",
        name: "Design",
        tools: ["Figma", "Lovable"],
      },
      {
        emoji: "⚙️",
        name: "Engineering",
        tools: ["Python", "FastAPI", "React", "spaCy", "GCP"],
      },
    ],
  },

  // Case-study copy lives in content/work/*.mdx (frontmatter + body); read it
  // through lib/work.ts. Only the UI strings around it are here.
  work: {
    cursorLabel: "View case study",
    viewAllLabel: "View all case studies",
    ogFooter: "Case study",
    index: {
      eyebrow: "Work",
      title: "Case Studies",
      lead: "AI products, platforms and product analyses, with the decisions and numbers behind them.",
    },
    page: {
      backLabel: "All work",
      roleLabel: "Role",
      timelineLabel: "Timeline",
      toolsLabel: "Tools",
      metricsLabel: "Key results",
      nextLabel: "Next case study",
      ctaTitle: "Want to talk about this work?",
      tableLabel: "Table, scrolls sideways on small screens",
    },
  },

  experience: {
    earlierRoles: {
      before: "Earlier roles are on my journey above, and in full on ",
      linkLabel: "my resume",
      after: ".",
    },
    roles: [
      {
        title: "Founding Product Manager",
        company: "YPoint Combinator (MapIoT AI)",
        logo: "/logos/ypoint-combinator.png",
        logoAlt: "YPoint Combinator logo",
        location: "Remote",
        dates: "May 2025 – Present",
        context: "Product lead for YPC Workspace (company management platform) and MakerSpace Information Systems (lab management and analytics).",
        bullets: [
          "Built YPC Workspace solo with Claude Code, a full-stack company platform for hiring, projects and internships now used by 30+ people daily.",
          "Closed a critical security gap by moving role-based permissions from the UI to the database level, across 5 user roles.",
          "Replaced inconsistent bonus decisions with a weighted eligibility engine (task completion, engagement, timeliness), making top-35% intern selection objective and auditable.",
          "Led a 6-person cross-functional team on MSIS and unblocked engineering with a technical PRD and MCP-based architecture for an AI operating layer with natural-language querying.",
          "Cut client feedback cycles from weeks to 2 days by replacing static designs with clickable prototypes built in Claude Code.",
        ],
        // Shown instead of the bullets above (the bullets are kept for reference).
        outcomes: [
          { metric: "30+ daily users", text: "on YPC Workspace, a company platform I built solo with Claude Code." },
          { metric: "Weeks → 2 days", text: "client feedback cycles, by replacing static designs with clickable prototypes." },
          { metric: "5 roles secured", text: "by moving permissions from the UI to the database, plus an auditable eligibility engine for intern bonuses." },
        ],
        current: true,
      },
      {
        title: "Graduate Research & Teaching Assistant",
        company: "Oklahoma State University",
        logo: "/logos/osu.png",
        logoAlt: "Oklahoma State University logo",
        location: "USA",
        dates: "Jan 2023 – Apr 2025",
        bullets: [
          "Built a Python NLP pipeline (spaCy, YAKE) that processed 18,900+ Glassdoor records, replacing manual keyword extraction in Excel for strategy research on analyst experience.",
          "Supported graduate instruction in Corporate Strategy and Programming for Data Science.",
        ],
      },
      {
        title: "I-Corps Scholar",
        company: "National Science Foundation",
        logo: "/logos/nsf.png",
        logoAlt: "National Science Foundation logo",
        location: "USA",
        dates: "Aug 2023 – Jan 2024",
        context: "Explored the commercial viability of Elsa, a home healthcare robot developed at Oklahoma State University.",
        bullets: [
          "Shaped B2B/B2C go-to-market and a dual-revenue pricing model, validating findings from 100+ customer interviews with an AI simulation layer.",
        ],
      },
      {
        title: "Software Developer",
        company: "Innovation Foundation at OSU",
        logo: "/logos/osu-innovation-foundation.png",
        logoAlt: "Innovation Foundation at OSU logo",
        location: "USA",
        dates: "Sept 2022 – Jan 2023",
        context: "Healthy Homes Youth, an Android app teaching students about health.",
        bullets: [
          "Built and iterated user-facing features within existing mobile workflows, translating project requirements into working functionality.",
        ],
      },
    ],
    educationIntro: { title: "Education" },
    gpaLabel: "GPA",
    highlightsLabel: "Highlights",
    education: [
      {
        degree: "MS in Management Information Systems",
        dates: "Aug 2022 – May 2024",
        school: "Spears School of Business, Oklahoma State University, USA",
        gpa: "3.83 / 4.0",
        gpaNote: "Distinction",
        logo: "/logos/osu.png",
        logoAlt: "Oklahoma State University logo",
        highlights: [
          "Founding Member @ Graduate Leadership Association at Spears",
          "CIE Scholarship recipient (only non-MBA recipient)",
          "OSU President's Recognition Award 2024",
        ],
      },
      {
        degree: "BTech in Electrical & Telecommunications Engineering",
        dates: "Aug 2019 – May 2022",
        school: "Sardar Patel Institute of Technology, University of Mumbai, India",
        gpa: "3.70 / 4.0",
        gpaNote: "First Class",
        logo: "/logos/spit.png",
        logoAlt: "Sardar Patel Institute of Technology logo",
        highlights: [
          "GraceHopper (GHC) Scholar – AnitaB.org",
          "Microsoft Learn Student Ambassador",
          "Delegate @ Harvard Project for Asian & International Relations (HPAIR)",
        ],
      },
    ],
    publicationsIntro: { title: "Publications" },
    readPaperLabel: "Read paper",
    slider: {
      region: "Publications",
      previous: "Previous publication",
      next: "Next publication",
      goTo: "Go to publication {n}",
      slide: "{n} of {total}",
      showingRange: "Showing publications {from}–{to} of {total}",
      showingOne: "Showing publication {from} of {total}",
    },
    // Newest first. Items with `draft: true` are never rendered (or put in
    // structured data); add `venueFull` for a tooltip and richer metadata.
    publications: [
      {
        title: "Data Driven Analysis for Startup Investments for Venture Capitalists",
        venue: "ICONAT",
        year: "2022",
        takeaway:
          "Taught me how investors structure evaluation frameworks, the logic behind the scoring systems I build.",
        href: "https://ieeexplore.ieee.org/document/9725892",
        publisher: "IEEE",
      },
      {
        title: "Image Captioning based Smart Navigation System for Visually Impaired",
        venue: "ICCICT",
        year: "2021",
        takeaway:
          "Shaped how I think about AI reliability when users depend on the system for safety.",
        href: "https://ieeexplore.ieee.org/document/9510102",
        publisher: "IEEE",
      },
      {
        title: "Forecasting FAANG Stocks using Hidden Markov Model",
        venue: "I2CT",
        venueFull: "2021 6th International Conference for Convergence in Technology (I2CT)",
        year: "2021",
        takeaway:
          "Taught me to model what's hidden from what's visible, predicting next-day stock prices with 97–99% accuracy.",
        href: "https://ieeexplore.ieee.org/document/9418216",
        publisher: "IEEE",
      },
    ],
  },

  writing: {
    readLabel: "Read",
    viewAllLabel: "View all writing",
    page: {
      backLabel: "All writing",
      keepReadingLabel: "Keep reading",
      linkedinCta: "View on LinkedIn",
      ogFooter: "Writing",
    },
    newsletter: {
      // TODO(chinmayi): pick an email provider (Buttondown, ConvertKit, Mailchimp,
      // Beehiiv...), then set `provider` and its form POST URL in `actionUrl`.
      // While `actionUrl` is empty the form submits nothing and shows
      // `unavailableMessage` instead.
      provider: null,
      actionUrl: "",
      heading: "Get one AI idea a week, with the product lens.",
      subline: "For PMs, founders and builders. No jargon, no hype.",
      emailLabel: "Email",
      emailPlaceholder: "you@company.com",
      submitLabel: "Subscribe",
      invalidMessage: "Enter a valid email address.",
      unavailableMessage: "Newsletter launching soon. Check back shortly.",
    },
    followCta: {
      line: "I post plain-language AI explainers for PMs and founders every week.",
      profile: {
        name: "Chinmayi Rane",
        tagline: "AI × Product, made simple",
        buttonLabel: "Follow",
        ariaLabel: "Follow Chinmayi Rane on LinkedIn (opens in new tab)",
        photo: "/profile-avatar.jpg",
      },
    },
  },

  // Each offer can take an optional `price` and a `cta.href`. Until then the
  // card shows `status` and the button stays hidden/points at the newsletter.
  offers: {
    items: [
      {
        kind: "course",
        chip: "Course · Coming soon",
        // TODO(chinmayi): confirm the course name and description.
        title: "AI Product Management, From Zero to Shipped",
        description:
          "A practical course for PMs who want to scope, prototype and ship their first AI feature.",
        // TODO(chinmayi): set `price` when you have one (it replaces `status`).
        status: "Waitlist open",
        // TODO(chinmayi): replace the mailto with a waitlist form link once you
        // have one. `href` is used when features.newsletter is true.
        cta: {
          label: "Join waitlist",
          href: "/#writing",
          hrefNoNewsletter:
            "mailto:chinmayi.m.rane@gmail.com?subject=Course%20waitlist",
        },
      },
      {
        kind: "template",
        chip: "Template",
        // TODO(chinmayi): confirm the template name and description.
        title: "The AI PRD Template",
        description:
          "The PRD structure I used to unblock engineering on an AI operating layer.",
        // TODO(chinmayi): set `price` and a purchase link when it is ready.
        status: "Coming soon",
        // TODO(chinmayi): replace the mailto with a sign-up/purchase link when
        // the template is ready. `href` is used when features.newsletter is true.
        cta: {
          label: "Get notified",
          href: "/#writing",
          hrefNoNewsletter:
            "mailto:chinmayi.m.rane@gmail.com?subject=PRD%20template",
        },
      },
      {
        kind: "mentorship",
        chip: "1:1 Mentorship",
        title: "Breaking into AI PM",
        description:
          "Career moves from engineering to product, portfolio reviews and AI PM interview prep.",
        // TODO(chinmayi): optionally add a `price`.
        featured: true,
        cta: {
          label: "Book a session",
          // TODO(chinmayi): replace the mailto with a Calendly or Topmate link.
          href: "mailto:chinmayi.m.rane@gmail.com?subject=Mentorship%20session",
        },
      },
    ],
  },

  // Add more testimonials by appending to this array: one renders as a single
  // centred card, two or more become a grid.
  testimonials: {
    readMoreLabel: "Read more",
    showLessLabel: "Show less",
    items: [
      {
        quote:
          "Chinmayi Rane is thoughtful, capable and consistent in her character through professional and social situations. The reliability she demonstrates in any given circumstance is indicative of the approach she will take to secure success in her career output as she moves forward in the professional world. While serving as a Graduate Teaching Assistant in the Spears School of Business, she supported differing faculty members who, term over term, equally rated her work exceptionally high. Furthermore, Chinmayi's level of on-campus involvement was rock-solid, participating in CIE Scholars, ISO, GLAS, and GPSGA each commanding significant time management, skillful communication and a lot of work – eventually leading to recognition by OSU's President Shrum. Based upon proven history, Chinmayi Rane has my full-fledged endorsement.",
        name: "Kenneth Kern",
        role: "Director, Business Graduate Programs at Oklahoma State University",
        context: "LinkedIn recommendation · April 2024",
        linkedin: "https://www.linkedin.com/in/kenneth-kern-152253139/",
        photo: "/testimonials/kenneth-kern.jpg",
        initials: "KK",
      },
    ],
  },

  contact: {
    // Icons here are emoji by design (the only place on the site that uses them).
    // They are decorative: shown with aria-hidden, rendered in Noto Color Emoji.
    emailLabel: "Email Me",
    emailIcon: "✉️",
    linkedinLabel: "LinkedIn",
    linkedinIcon: "🔗",
    resumeLabel: "Download Resume",
    resumeIcon: "📄",
    location: { icon: "📍", prefix: "Currently based in", place: "Mumbai, India" },
    chips: [
      { icon: "🌍", label: "Available worldwide", dot: true },
      { icon: "💼", label: "Remote · Hybrid · On-site" },
      { icon: "✈️", label: "Open to relocation" },
    ],
  },

  // Section headings, taken from design/design-reference.html.
  sections: {
    about: { eyebrow: "About", title: "A Bit About Me" },
    whoIHelp: {
      eyebrow: "Who I Help",
      title: "Who I Help",
      lead: "I enjoy turning messy AI ideas into products people use, and helping the next wave of PMs find their way in.",
    },
    advisory: {
      eyebrow: "Beyond Product Management",
      title: "Advisory & Mentorship",
      lead: "Alongside my full-time role, I help early-stage teams shape AI products and mentor people moving into product management.",
    },
    journey: {
      eyebrow: "Journey",
      title: "My Career Journey",
      lead: "From engineering in Mumbai to product in the US, and back to building AI products.",
    },
    expertise: {
      eyebrow: "Expertise",
      title: "How I Build Products",
      lead: "From the first customer interview to a working AI prototype, and the metrics that prove it worked.",
    },
    howIThink: {
      eyebrow: "Product Philosophy",
      title: "How I Think",
      lead: "The principles that guide how I discover, build, measure and improve AI products.",
    },
    work: {
      eyebrow: "Featured Work",
      title: "Products I've Shaped",
      lead: "Case studies from 0→1 platforms, AI layers and go-to-market research.",
    },
    // (The old title was "Work Experience", with the lead "From engineering to research to product, across India and the US.")
    experience: {
      eyebrow: "Right now",
      title: "What I'm Doing Now",
    },
    writing: {
      eyebrow: "Writing",
      title: "AI × Product, Made Simple",
      lead: "Plain-language explainers on how AI works and what it means for real product decisions.",
    },
    offers: {
      eyebrow: "Learn with me",
      title: "Courses, Templates & Mentorship",
      lead: "Practical resources for PMs who want to build with AI.",
    },
    testimonials: { eyebrow: "Testimonials", title: "And what they say about me" },
    contact: {
      // "\n" marks the desktop line break (see SectionHeader).
      title: "Let's Build Better Products\nTogether",
      lead: "Whether you're hiring a Product Manager, looking for product advisory, or seeking Product Management mentorship, I'd love to hear about your goals and explore how we can work together.",
    },
  },
};

/** URL of an article (app/writing/[slug]). */
export function postHref(slug: string): string {
  return `/writing/${slug}`;
}

/** URL of a case-study page (app/work/[slug]). */
export function caseStudyHref(slug: string): string {
  return `/work/${slug}`;
}

/** Header nav links, minus any whose feature flag is off (e.g. "Courses" while offers is off). */
export function navLinks(): Array<LinkItem & { ids: string[] }> {
  return site.nav
    .filter((link) => !link.feature || site.features[link.feature])
    .map(({ label, href, alsoIds = [] }) => ({
      label,
      href,
      // Section ids that count as this link: the href's own plus any extras.
      ids: [href.replace(/^\/#/, ""), ...alsoIds],
    }));
}

/** Link for an offer button, honouring the newsletter feature flag. */
export function offerHref(cta: NonNullable<OfferItem["cta"]>): string | undefined {
  if (!site.features.newsletter && cta.hrefNoNewsletter) return cta.hrefNoNewsletter;
  return cta.href;
}

/** Hero chips: always-on ones plus the one that depends on the newsletter flag. */
export function heroChips(): string[] {
  const { chips, newsletterChip, writingChip } = site.hero;
  return [...chips, site.features.newsletter ? newsletterChip : writingChip];
}
