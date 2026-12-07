"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { EYFA, NAV } from "@/lib/eyfa";
import { PROGRAMME } from "@/lib/config";

/**
 * Slim frosted bar in the manner of Apple's section navigation: name on the left, quiet links and one small
 * pill button on the right. It sticks to the top; the hairline under it appears once you scroll.
 */
export function Header() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [sheetH, setSheetH] = useState<number>();
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(scrollY > 8);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Mobile menu: lock page scroll, close on Escape or when the screen gets wide.
  useEffect(() => {
    document.documentElement.classList.toggle("e-menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => innerWidth >= 1000 && setOpen(false);
    addEventListener("keydown", onKey);
    addEventListener("resize", onResize);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("resize", onResize);
      document.documentElement.classList.remove("e-menu-open");
    };
  }, [open]);

  const on = (href: string) => path === href || path.startsWith(href + "/");

  return (
    <header ref={bar} className={`n-hdr${scrolled || open ? " scrolled" : ""}`}>
      <div className="e-wrap n-bar">
        <Link href="/" className="n-brand" aria-label="EYFA home" onClick={() => setOpen(false)}>
          <img src="/brand/eyfa-mark.png" alt="" width={360} height={151} />
          <b>EYFA</b>
        </Link>
        <nav className="n-nav" aria-label="Main">
          {NAV.map(([href, label]) => (
            <Link key={href} href={href} className={on(href) ? "on" : undefined} aria-current={on(href) ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="n-actions">
          {/* GEYFSP pages have their own look: a plain link loads them fresh */}
          <a href="/geyfsp/apply" className="y-pill sm">Apply</a>
          <button
            type="button"
            className="n-menu-btn"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="n-menu"
            onClick={() => {
              // The ribbon above the header may still be on screen: size the menu to the space left under the header.
              // (The header's backdrop blur makes it the menu's containing block, so the menu's top is the bar height.)
              const b = bar.current?.getBoundingClientRect().bottom;
              if (!open && b !== undefined) setSheetH(innerHeight - b);
              setOpen(!open);
            }}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
      <nav
        id="n-menu"
        className={`n-sheet${open ? " open" : ""}`}
        aria-label="Main"
        aria-hidden={!open}
        style={sheetH ? ({ "--sheet-h": `${sheetH}px` } as CSSProperties) : undefined}
      >
        <div className="e-wrap">
          {[["/", "Home"] as const, ...NAV].map(([href, label]) => (
            <Link key={href} href={href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} aria-current={path === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
          <div className="n-sheet-foot">
            <a href="/geyfsp/apply" className="y-pill lg" tabIndex={open ? 0 : -1}>Apply to GEYFSP {PROGRAMME.year}</a>
            <Link href="/get-involved#partner" className="y-pill lg quiet" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>Partner with us</Link>
            <a href={`mailto:${EYFA.email}`} className="n-sheet-mail" tabIndex={open ? 0 : -1}>{EYFA.email}</a>
          </div>
        </div>
      </nav>
    </header>
  );
}
