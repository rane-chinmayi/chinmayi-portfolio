"use client";

import { useEffect, useState } from "react";

export interface TrackedLink {
  href: string;
  /** Every section id that counts as this link (e.g. education + publications). */
  ids: string[];
}

/**
 * Which nav link's section is in view. An IntersectionObserver watches a thin band
 * about 40% down the viewport; the section crossing it (the last one in the page
 * if two do) is active. In the hero, or above the first section, nothing is active;
 * at the very bottom of the page the last link is (a short last section never
 * reaches the band). Returns the active link's `href`, or null.
 */
export function useActiveSection(links: TrackedLink[]): string | null {
  const [active, setActive] = useState<string | null>(null);
  const key = links.map((l) => `${l.href}:${l.ids.join("+")}`).join("|");

  useEffect(() => {
    const idToHref = new Map<string, string>();
    for (const link of links) for (const id of link.ids) idToHref.set(id, link.href);

    const elements = Array.from(idToHref.keys())
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;
    // Document order, so "the last one crossing the band" is well defined.
    elements.sort((a, b) =>
      a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
    );

    const lastHref = links[links.length - 1]?.href ?? null;

    // Whether a section crosses the band line (40% down the viewport). Read from the
    // live geometry, so it is right even if an observer callback is late.
    const crosses = (el: HTMLElement) => {
      const { top, bottom } = el.getBoundingClientRect();
      const line = window.innerHeight * 0.4;
      return top <= line && bottom > line;
    };

    const update = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom && window.scrollY > 200) return setActive(lastHref);
      if (window.scrollY < 80) return setActive(null);
      const current = elements.filter(crosses).pop();
      // Between two sections (nothing on the line): keep the previous one.
      if (current) setActive(idToHref.get(current.id) ?? null);
    };

    const observer = new IntersectionObserver(
      update,
      { rootMargin: "-40% 0px -59% 0px", threshold: 0 },
    );
    elements.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", update, { passive: true });
    update();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
    // `key` stands in for `links`, which is a new array on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return active;
}
