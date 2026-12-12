"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** Easing per frame: the pill closes 15% of the remaining distance each frame. */
const LERP = 0.15;

/**
 * "View case study" cursor for a card: while the mouse is over the card (desktop pointers only,
 * see `.wc-cursor` in globals.css) the card dims a little and a pill follows the pointer with a
 * lerp. With keyboard focus the pill sits centred (no tracking); under reduced motion it also
 * stays centred. Decorative (aria-hidden): the card link already has a name. Put it inside the
 * card element (which must be `relative`); it listens on its parent.
 */
export default function CardCursor({ label }: { label: string }) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const card = root?.parentElement;
    const pill = pillRef.current;
    if (!root || !card || !pill) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pos = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let frame = 0;

    const clamp = () => {
      // keep the whole pill inside the card
      const halfW = pill.offsetWidth / 2 + 8;
      const halfH = pill.offsetHeight / 2 + 8;
      target.x = Math.min(Math.max(target.x, halfW), card.clientWidth - halfW);
      target.y = Math.min(Math.max(target.y, halfH), card.clientHeight - halfH);
    };
    const draw = () => {
      pill.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`;
    };
    const tick = () => {
      pos.x += (target.x - pos.x) * LERP;
      pos.y += (target.y - pos.y) * LERP;
      draw();
      frame =
        Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.3
          ? requestAnimationFrame(tick)
          : 0;
    };
    const moveTo = (x: number, y: number, snap: boolean) => {
      target.x = x;
      target.y = y;
      clamp();
      if (snap || reduced.matches) {
        pos.x = target.x;
        pos.y = target.y;
        draw();
      } else if (!frame) {
        frame = requestAnimationFrame(tick);
      }
    };
    const centre = () => moveTo(card.clientWidth / 2, card.clientHeight / 2, true);
    const local = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top] as const;
    };

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (reduced.matches) centre();
      else moveTo(...local(e), true);
      setVisible(true);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reduced.matches) return;
      moveTo(...local(e), false);
    };
    const onLeave = () => setVisible(false);
    const onFocusIn = () => {
      if (!card.matches(":focus-visible")) return;
      centre();
      setVisible(true);
    };

    card.addEventListener("pointerenter", onEnter);
    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerleave", onLeave);
    card.addEventListener("focusin", onFocusIn);
    card.addEventListener("focusout", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      card.removeEventListener("pointerenter", onEnter);
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", onLeave);
      card.removeEventListener("focusin", onFocusIn);
      card.removeEventListener("focusout", onLeave);
    };
  }, []);

  return (
    <span
      ref={rootRef}
      aria-hidden="true"
      data-visible={visible}
      className="wc-cursor pointer-events-none absolute inset-0 overflow-hidden rounded-card"
    >
      <span className="wc-dim absolute inset-0 bg-background/15" />
      <span
        ref={pillRef}
        className="wc-pill absolute left-0 top-0 flex items-center gap-1.5 whitespace-nowrap rounded-pill border border-border-strong bg-background px-4 py-2 text-[14px] font-semibold text-foreground"
      >
        {label}
        <ArrowRight className="size-4" aria-hidden="true" />
      </span>
    </span>
  );
}
