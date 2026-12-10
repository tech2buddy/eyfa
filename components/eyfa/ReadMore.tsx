"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";

/**
 * Long text on phones: shows the first few lines with a soft fade and a "View more" button that drops the
 * rest down. On tablet and desktop the full text always shows and the button is hidden (all in CSS, so there
 * is no flash on load). If the text is short enough to fit (or nearly), the fade and button are removed.
 */
export function ReadMore({
  children,
  height = 168,
  tone = "dark",
  className,
}: {
  children: ReactNode;
  /** Collapsed height on phones, in px. */
  height?: number;
  /** "light" for white text on a dark background. */
  tone?: "dark" | "light";
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [fits, setFits] = useState(false);
  const body = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    const el = body.current;
    if (!el) return;
    const check = () => setFits(el.scrollHeight <= height + 80);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [height]);

  return (
    <div
      // State lives in data attributes: the class list must stay fixed, because the scroll-reveal script adds
      // its own class to it and a re-render would wipe that out.
      className={`rm${tone === "light" ? " light" : ""}${className ? ` ${className}` : ""}`}
      data-open={open ? "" : undefined}
      data-fits={fits ? "" : undefined}
      style={{ "--rm-h": `${height}px` } as CSSProperties}
    >
      <div ref={body} id={id} className="rm-body">
        {children}
      </div>
      <button type="button" className="rm-btn" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {open ? "View less" : "View more"}
        <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
    </div>
  );
}
