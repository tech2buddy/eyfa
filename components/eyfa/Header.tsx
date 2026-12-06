"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { EYFA, NAV } from "@/lib/eyfa";
import { PROGRAMME } from "@/lib/config";

export function Header() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(scrollY > 40);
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
    const onResize = () => innerWidth >= 900 && setOpen(false);
    addEventListener("keydown", onKey);
    addEventListener("resize", onResize);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("resize", onResize);
      document.documentElement.classList.remove("e-menu-open");
    };
  }, [open]);

  const on = (href: string) => path === href || path.startsWith(href + "/");
  // The home page opens on a full-screen photo: the header starts white-on-photo, then turns solid.
  const solid = scrolled || open;
  const over = path === "/" && !solid;

  return (
    <header className={`e-hdr${solid ? " solid" : ""}${over ? " over" : ""}`}>
      <div className="e-wrap e-bar">
        <Link href="/" className="e-brand" aria-label="EYFA home" onClick={() => setOpen(false)}>
          <img src={over ? "/brand/eyfa-mark-light.png" : "/brand/eyfa-mark.png"} alt="" width={360} height={151} />
          <span>EYFA</span>
        </Link>
        <nav className="e-nav" aria-label="Main">
          {NAV.map(([href, label]) => (
            <Link key={href} href={href} className={on(href) ? "on" : undefined} aria-current={on(href) ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="e-hdr-actions">
          {/* GEYFSP pages have their own look: a plain link loads them fresh */}
          <a href="/geyfsp/apply" className="e-btn primary sm e-hdr-apply" aria-label="Apply to GEYFSP">
            Apply<span className="e-hide-sm"> to GEYFSP</span>
          </a>
          <button
            type="button"
            className="e-menu-btn"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="e-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span /><span />
          </button>
        </div>
      </div>
      <nav id="e-menu" className={`e-sheet${open ? " open" : ""}`} aria-label="Main" aria-hidden={!open}>
        <div className="e-wrap e-sheet-in">
          <div className="e-sheet-links">
            {[["/", "Home"] as const, ...NAV].map(([href, label], i) => (
              <Link
                key={href}
                href={href}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                aria-current={path === href ? "page" : undefined}
                style={{ transitionDelay: open ? `${60 + i * 35}ms` : "0ms" }}
              >
                {label}
              </Link>
            ))}
          </div>
          <div className="e-sheet-foot">
            <span className="e-label">GEYFSP {PROGRAMME.year} programme</span>
            <a href="/geyfsp/apply" className="e-btn primary" tabIndex={open ? 0 : -1}>Apply now</a>
            <a href="/geyfsp" className="e-btn ghost" tabIndex={open ? 0 : -1}>About the programme</a>
            <a href={`mailto:${EYFA.email}`} className="e-sheet-mail" tabIndex={open ? 0 : -1}>{EYFA.email}</a>
          </div>
        </div>
      </nav>
    </header>
  );
}
