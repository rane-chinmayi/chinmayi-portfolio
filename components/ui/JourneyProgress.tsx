"use client";

import { useEffect, useRef, type ReactNode } from "react";

const DURATION_MS = 1600;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Drives the Career Journey animation. Server-rendered children are fully drawn
 * and visible (`--p: 1` in globals.css), so with no JS, or with
 * prefers-reduced-motion, nothing changes. With JS, once the list first scrolls
 * into view the progress variable `--p` runs 0 to 1 over 1.6s (ease-in-out): the
 * connector fills from it, and each `[data-jr-node]` (with its `data-at`, the
 * point on the path where the line reaches it) fades and scales in as the line
 * arrives. It plays once per page load; nothing is stored.
 */
export default function JourneyProgress({
  children,
  className,
  label,
}: {
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nodes = Array.from(root.querySelectorAll<HTMLElement>("[data-jr-node]"));
    const show = (el: HTMLElement) => el.removeAttribute("data-jr");
    const finish = () => {
      root.style.removeProperty("--p");
      nodes.forEach(show);
    };

    // Hide everything, then play when the list first enters the viewport.
    root.style.setProperty("--p", "0");
    nodes.forEach((el) => el.setAttribute("data-jr", "hidden"));

    let frame = 0;
    let safety = 0;
    const play = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const p = easeInOut(Math.min(1, (now - start) / DURATION_MS));
        root.style.setProperty("--p", String(p));
        for (const el of nodes) {
          if (p >= Number(el.dataset.at ?? 0) - 0.001) show(el);
        }
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
      // If frames are throttled (background tab), still end fully drawn.
      safety = window.setTimeout(finish, DURATION_MS + 1500);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        play();
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(root);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(safety);
      finish();
    };
  }, []);

  return (
    <ol ref={ref} className={className} aria-label={label}>
      {children}
    </ol>
  );
}
