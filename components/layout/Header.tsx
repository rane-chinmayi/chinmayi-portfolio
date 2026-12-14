"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import { navLinks, site } from "@/content/site";
import { cn } from "@/lib/cn";
import { usePathname } from "next/navigation";
import { useActiveSection } from "@/lib/use-active-section";

const MOBILE_NAV_ID = "mobile-nav";
// Below this width the 8 links + Resume no longer fit the pill comfortably.
const DESKTOP_QUERY = "(min-width: 1024px)";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const links = navLinks();
  const sectionHref = useActiveSection(links);
  // On /writing and /writing/[slug] the Writing link is the active one.
  const onWriting = usePathname().startsWith("/writing");
  const activeHref = onWriting ? "/#writing" : sectionHref;

  // Sliding underline: follows the active link (position + width measured from it).
  const listRef = useRef<HTMLUListElement>(null);
  const [bar, setBar] = useState<{ left: number; width: number } | null>(null);
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const el = activeHref
        ? list.querySelector<HTMLElement>(`a[href="${activeHref}"]`)
        : null;
      setBar(el && el.offsetWidth ? { left: el.offsetLeft, width: el.offsetWidth } : null);
    };
    measure();
    const observer = new ResizeObserver(measure); // fonts loading, window resize
    observer.observe(list);
    return () => observer.disconnect();
  }, [activeHref]);

  const closeMenu = () => setIsOpen(false);

  // Scroll state: more opaque pill with a shadow once the page moves.
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the mobile menu is open: Escape and outside clicks close it.
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isOpen]);

  // Resizing up to the desktop layout closes the mobile menu.
  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-5"
    >
      <div className="relative mx-auto max-w-[var(--nav-max)]">
        <div
          className={cn(
            "flex items-center justify-between rounded-pill border bg-surface-solid/[0.78] py-3.5 pl-6 pr-3 backdrop-blur-md transition-[border-color,box-shadow] duration-300 min-[1024px]:pl-7 min-[1024px]:pr-[18px]",
            isScrolled
              ? "border-border-strong shadow-elevated"
              : "border-border",
          )}
        >
          <Link
            href="/#top"
            onClick={closeMenu}
            className="font-heading text-[22px] font-bold leading-none text-foreground transition-opacity hover:opacity-80 active:opacity-70"
          >
            {site.shortName}
            <span className="text-accent-text">.</span>
          </Link>

          <div className="hidden items-center gap-6 min-[1024px]:flex">
            <nav aria-label={site.labels.primaryNav}>
              <ul ref={listRef} className="relative flex items-center gap-6">
                {links.map((link) => {
                  const isActive = link.href === activeHref;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={isActive ? "location" : undefined}
                        className={cn(
                          "block text-[14px] font-medium transition-colors active:text-muted",
                          isActive ? "text-heading" : "text-muted hover:text-foreground",
                        )}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
                {/* Decorative active-link underline: 2px accent gradient, 6px below the text. */}
                <span
                  aria-hidden="true"
                  className="bg-accent bg-accent-gradient pointer-events-none absolute -bottom-2 left-0 h-0.5 rounded-pill transition-[transform,width,opacity] duration-[250ms] ease-out motion-reduce:transition-none"
                  style={{
                    width: bar?.width ?? 0,
                    transform: `translateX(${bar?.left ?? 0}px)`,
                    opacity: bar ? 1 : 0,
                  }}
                />
              </ul>
            </nav>
            <Button href={site.links.resume} newTab size="sm">
              {site.labels.resume}
            </Button>
          </div>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls={MOBILE_NAV_ID}
            aria-label={isOpen ? site.labels.closeMenu : site.labels.openMenu}
            className="inline-flex size-10 items-center justify-center rounded-pill text-foreground transition-colors hover:bg-fill-chip active:bg-fill-soft min-[1024px]:hidden"
          >
            {isOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* `hidden` removes the closed panel from layout, tab order and the
            accessibility tree. It sizes to its content and scrolls if the
            viewport is shorter than the menu. */}
        <div
          id={MOBILE_NAV_ID}
          hidden={!isOpen}
          className="absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-card border border-border-strong bg-surface-solid/95 p-4 shadow-elevated backdrop-blur-md min-[1024px]:hidden"
        >
          <nav aria-label={site.labels.mobileNav}>
            <ul className="flex flex-col gap-1">
              {links.map((link) => {
                const isActive = link.href === activeHref;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "flex items-center gap-3 rounded-inner px-3 py-3 text-base font-medium transition-colors hover:bg-fill-chip active:bg-fill-soft",
                        isActive ? "bg-fill-subtle text-accent-text" : "text-muted hover:text-foreground",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "size-1.5 shrink-0 rounded-pill",
                          isActive ? "bg-accent" : "bg-transparent",
                        )}
                      />
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <Button
            href={site.links.resume}
            newTab
           
            onClick={closeMenu}
            className="mt-3 w-full"
          >
            {site.labels.resume}
          </Button>
        </div>
      </div>
    </header>
  );
}
