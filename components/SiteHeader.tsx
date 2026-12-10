"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const SECTIONS = [
  ["about", "About"],
  ["objectives", "Objectives"],
  ["outcomes", "Outcomes"],
  ["sdgs", "SDGs"],
  ["who-can-apply", "Who can apply"],
  ["how-to-apply", "How to apply"],
] as const;

export function SiteHeader({ solid = false, showNav = true }: { solid?: boolean; showNav?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(scrollY > 24);
      if (!showNav) return;
      let cur = "";
      for (const [id] of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 140) cur = id;
      }
      setActive(cur);
    };
    // At most one check per frame, however many scroll events the browser fires
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [showNav]);

  // Mobile menu: lock page scroll, close on Escape or when the screen gets wide.
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => innerWidth >= 960 && setOpen(false);
    addEventListener("keydown", onKey);
    addEventListener("resize", onResize);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("resize", onResize);
      document.documentElement.classList.remove("menu-open");
    };
  }, [open]);

  return (
    <header className={`hdr${solid || open ? " solid" : ""}${scrolled ? " scrolled" : ""}`}>
      <div className="wrap bar">
        <Link href="/geyfsp" className="wordmark" aria-label="GEYFSP 2027 home" onClick={() => setOpen(false)}>
          <b>GEYFSP <span>2027</span></b>
          <small>EYFA × Bakwena</small>
        </Link>
        {showNav && (
          <nav aria-label="Programme" className="desk-nav">
            {SECTIONS.map(([id, label]) => (
              <Link key={id} href={`/geyfsp#${id}`} className={active === id ? "on" : undefined}>
                {label}
              </Link>
            ))}
          </nav>
        )}
        <div className="hdr-actions">
          {showNav ? (
            <Link href="/geyfsp/apply" className="btn primary">Apply now</Link>
          ) : (
            <Link href="/geyfsp" className="btn ghost hdr-back" aria-label="Back to programme">
              <span className="lg">Back to programme</span>
              <span className="sm">Close</span>
            </Link>
          )}
          {showNav && (
            <button
              type="button"
              className="menu-toggle"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              <span /><span />
            </button>
          )}
        </div>
      </div>
      {showNav && (
        <nav id="mobile-menu" className={`msheet${open ? " open" : ""}`} aria-label="Programme" aria-hidden={!open}>
          <div className="wrap">
            {SECTIONS.map(([id, label]) => (
              <a
                key={id}
                href={`/geyfsp#${id}`}
                tabIndex={open ? 0 : -1}
                onClick={(e) => {
                  const target = document.getElementById(id);
                  if (!target) return; // not on the homepage: let the link navigate
                  e.preventDefault();
                  // Unlock the page right away (not after React re-renders), then scroll.
                  document.documentElement.classList.remove("menu-open");
                  setOpen(false);
                  requestAnimationFrame(() => {
                    target.scrollIntoView({ behavior: "smooth", block: "start" });
                    history.replaceState(null, "", `#${id}`);
                  });
                }}
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
