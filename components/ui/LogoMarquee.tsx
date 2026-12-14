"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { WorkedWithItem } from "@/content/types";
import { newTabProps } from "@/lib/links";
import { site } from "@/content/site";

/** Scroll speed in px per second. */
const SPEED = 75;
/** Each group is repeated until it has at least this many tiles (so it is wider than any screen). */
const MIN_TILES = 8;

function Tile({ item, hidden }: { item: WorkedWithItem; hidden: boolean }) {
  // If a logo file fails to load, show an empty tile and the name (never the alt text).
  const [failed, setFailed] = useState(false);
  const rootRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    // An image that already failed before hydration never fires React's onError.
    const img = rootRef.current?.querySelector("img");
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  // Every item has the same structure: a 56px white tile (8px padding, so the logo fits a
  // 40px box, object-contain, centred) with the name underneath. The name space is reserved
  // (two lines) even for logo-only items, so every item has the same height.
  const content = (
    <span ref={rootRef} className="flex w-[160px] flex-col items-center text-center">
      <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-[rgb(var(--logo-tile)/0.95)] p-2">
        {!failed && (
          <Image
            src={item.logo}
            alt={hidden ? "" : `${item.name} logo`}
            width={40}
            height={40}
            sizes="40px"
            // Tiny pre-sized PNGs: serve as is. (The dev image optimizer, without sharp, can hang
            // converting some of them to WebP/AVIF, which left empty tiles.)
            unoptimized
            loading="eager"
            onError={() => setFailed(true)}
            className="size-full object-contain opacity-[0.9] transition-opacity duration-[250ms] group-focus-within/item:opacity-100 group-hover/item:opacity-100 motion-reduce:transition-none"
          />
        )}
      </span>
      <span className="mt-2.5 block min-h-[34px] text-[13px] font-medium leading-[17px] text-muted transition-colors duration-[250ms] group-focus-within/item:text-heading group-hover/item:text-heading motion-reduce:transition-none">
        {!item.hideName || failed ? item.name : null}
      </span>
    </span>
  );
  if (!item.url || hidden) return content;
  return (
    <a href={item.url} {...newTabProps} className="block rounded-xl">
      {content}
      <span className="sr-only">{site.labels.opensInNewTab}</span>
    </a>
  );
}

/**
 * Right-to-left logo marquee. The track holds two identical groups; only the first
 * copy of the list is exposed to assistive tech. The duration is set from the
 * measured group width so the speed stays ~75px/s whatever the number of logos.
 */
export default function LogoMarquee({ items }: { items: WorkedWithItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLUListElement>(null);
  const reps = Math.max(1, Math.ceil(MIN_TILES / items.length));

  useLayoutEffect(() => {
    const track = trackRef.current;
    const group = groupRef.current;
    if (!track || !group) return;
    const apply = () => {
      const width = group.getBoundingClientRect().width;
      if (width > 0) track.style.setProperty("--ww-duration", `${(width / SPEED).toFixed(1)}s`);
    };
    apply();
    const observer = new ResizeObserver(apply); // images loading, fonts
    observer.observe(group);
    return () => observer.disconnect();
  }, []);

  const tiles = (hiddenGroup: boolean) =>
    Array.from({ length: reps }, (_, rep) =>
      items.map((item) => {
        const hidden = hiddenGroup || rep > 0;
        return (
          <li
            key={`${rep}-${item.name}`}
            className={`ww-item group/item relative shrink-0 pb-2 pr-10 pt-3 ${hidden && rep > 0 ? "ww-dup" : ""}`}
            aria-hidden={hidden || undefined}
          >
            <Tile item={item} hidden={hidden} />
          </li>
        );
      }),
    );

  return (
    <div className="ww-strip">
      <div ref={trackRef} className="ww-track">
        <ul ref={groupRef} className="ww-group flex shrink-0">
          {tiles(false)}
        </ul>
        <ul aria-hidden="true" className="ww-group ww-dup flex shrink-0">
          {tiles(true)}
        </ul>
      </div>
    </div>
  );
}
