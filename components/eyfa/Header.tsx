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
  // Over a full-bleed photo hero (the home page): the bar is see-through with white type until the hero scrolls away.
  const [over, setOver] = useState(false);
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<number | null>(null);
  const [sheetH, setSheetH] = useState<number>();
  const bar = useRef<HTMLElement>(null);
  // Desktop: which section's full-width menu is unfolded under the bar.
  const [fly, setFly] = useState<number | null>(null);
  const flyTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  /** A short pause before opening or closing, so brushing past the bar with the mouse does nothing. */
  const flyTo = (n: number | null, wait = 0) => {
    clearTimeout(flyTimer.current);
    if (wait) flyTimer.current = setTimeout(() => setFly(n), wait);
    else setFly(n);
  };

  useEffect(() => () => clearTimeout(flyTimer.current), []);
  useEffect(() => {
    if (fly === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Keep the keyboard user's place: back to the section's own link in the bar.
      const item = bar.current?.querySelectorAll<HTMLElement>(".n-item")[fly];
      if (item?.querySelector(".n-fly")?.contains(document.activeElement)) item.querySelector<HTMLElement>("a")?.focus();
      setFly(null);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [fly]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(scrollY > 8);
      const hero = document.querySelector(".hx");
      const barH = bar.current?.offsetHeight ?? 52;
      setOver(!!hero && hero.getBoundingClientRect().bottom > barH + 1);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [path]);

  // Mobile menu: lock page scroll, close on Escape or when the screen gets wide.
  useEffect(() => {
    document.documentElement.classList.toggle("e-menu-open", open);
    if (!open) {
      setSub(null);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setSub((cur) => {
        if (cur === null) setOpen(false);
        return null;
      });
    };
    const onResize = () => innerWidth >= 1000 && setOpen(false);
    addEventListener("keydown", onKey);
    addEventListener("resize", onResize);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("resize", onResize);
      document.documentElement.classList.remove("e-menu-open");
    };
  }, [open]);

  const on = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(href + "/"));

  return (
    <header
      ref={bar}
      className={`n-hdr${scrolled || open ? " scrolled" : ""}${over && !open && fly === null ? " over" : ""}${fly !== null ? " fly" : ""}`}
      onPointerLeave={(e) => e.pointerType === "mouse" && flyTo(null, 140)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) flyTo(null); }}
    >
      <div className="e-wrap n-bar">
        <Link href="/" className="n-brand" aria-label="EYFA home" onClick={() => setOpen(false)}>
          <img src="/brand/eyfa-mark.png" alt="" width={360} height={151} />
          <b>EYFA</b>
        </Link>
        <nav className="n-nav" aria-label="Main">
          {NAV.map((item, n) => (
            <div
              key={item.href}
              className="n-item"
              onPointerEnter={(e) => e.pointerType === "mouse" && flyTo(item.sub ? n : null, fly === null ? 110 : 60)}
            >
              <Link
                href={item.href}
                className={on(item.href) ? "on" : undefined}
                aria-current={path === item.href ? "page" : undefined}
                aria-expanded={item.sub ? fly === n : undefined}
                onClick={() => flyTo(null)}
                onFocus={(e) => e.target.matches(":focus-visible") && e.relatedTarget && !e.currentTarget.parentElement?.contains(e.relatedTarget) && flyTo(item.sub ? n : null)}
              >
                {item.label}
              </Link>
              {item.sub ? (
                <div className={`n-fly${fly === n ? " open" : ""}`} onPointerEnter={(e) => { e.stopPropagation(); flyTo(n); }}>
                  <div className="e-wrap n-fly-in">
                    <div className="n-fly-main">
                      <p>{item.label}</p>
                      <ul className={item.sub.length > 4 ? "two" : undefined}>
                        {item.sub.map(([href, label]) => (
                          <li key={href}><Link href={href} onClick={() => flyTo(null)}>{label}</Link></li>
                        ))}
                      </ul>
                    </div>
                    <div className="n-fly-side">
                      <p>Quick links</p>
                      <ul>
                        <li><Link href="/get-involved/donate" onClick={() => flyTo(null)}>Donate Now</Link></li>
                        {/* GEYFSP pages have their own look: a plain link loads them fresh */}
                        <li><a href="/geyfsp">Apply for GEYFSP {PROGRAMME.year}</a></li>
                        <li><Link href="/contact" onClick={() => flyTo(null)}>Contact us</Link></li>
                      </ul>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          ))}
        </nav>
        <div className="n-actions">
          <Link href="/get-involved/donate" className="y-pill sm">Donate</Link>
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
      <div className="n-scrim" aria-hidden="true" />
      <nav
        id="n-menu"
        className={`n-sheet${open ? " open" : ""}`}
        aria-label="Main"
        aria-hidden={!open}
        style={sheetH ? ({ "--sheet-h": `${sheetH}px` } as CSSProperties) : undefined}
      >
        {/* Apple-style drill-down: the main list, and one panel per section that slides in from the right. */}
        <div className={`n-panes${sub !== null ? " deep" : ""}`}>
          <div className="n-pane e-wrap" aria-hidden={sub !== null}>
            <ul className="n-main">
              {NAV.map((item, n) => (
                <li key={item.href} style={{ ["--i" as string]: n }}>
                  {item.sub ? (
                    <button type="button" tabIndex={open && sub === null ? 0 : -1} onClick={() => setSub(n)} aria-expanded={sub === n}>
                      <span>{item.label}</span>
                      <svg viewBox="0 0 10 16" width="9" height="14" aria-hidden="true"><path d="M2 2l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </button>
                  ) : (
                    <Link href={item.href} tabIndex={open && sub === null ? 0 : -1} onClick={() => setOpen(false)} aria-current={path === item.href ? "page" : undefined}>
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <div className="n-sheet-foot" style={{ ["--i" as string]: NAV.length }}>
              <Link href="/get-involved/donate" className="n-cta primary" tabIndex={open && sub === null ? 0 : -1} onClick={() => setOpen(false)}>Donate Now and Make an Impact</Link>
              {/* GEYFSP pages have their own look: a plain link loads them fresh */}
              <a href="/geyfsp" className="n-cta" tabIndex={open && sub === null ? 0 : -1}>Apply for GEYFSP {PROGRAMME.year}</a>
              <a href={`mailto:${EYFA.email}`} className="n-sheet-mail" tabIndex={open && sub === null ? 0 : -1}>{EYFA.email}</a>
            </div>
          </div>
          <div className="n-pane n-subpane e-wrap" aria-hidden={sub === null}>
            {sub !== null && NAV[sub].sub ? (
              <>
                <button type="button" className="n-back" onClick={() => setSub(null)} tabIndex={open ? 0 : -1}>
                  <svg viewBox="0 0 10 16" width="8" height="13" aria-hidden="true"><path d="M8 2L2 8l6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  Back
                </button>
                <p className="n-sub-title">{NAV[sub].label}</p>
                <ul className="n-subs">
                  <li style={{ ["--i" as string]: 0 }}>
                    <Link href={NAV[sub].href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>{NAV[sub].label} overview</Link>
                  </li>
                  {NAV[sub].sub!.map(([href, label], k) => (
                    <li key={href} style={{ ["--i" as string]: k + 1 }}>
                      <Link href={href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>{label}</Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        </div>
      </nav>
    </header>
  );
}
