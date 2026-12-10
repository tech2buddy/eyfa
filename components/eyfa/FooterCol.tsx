"use client";

import { useEffect, useId, useState, type ReactNode } from "react";

/**
 * One footer link group. On phones it folds into a single row that opens on tap (as on apple.com); from tablet
 * width up the links are always shown and the heading is plain text.
 */
export function FooterCol({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [wide, setWide] = useState(true);
  const id = useId();
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 735px)");
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return (
    <div className={`fc${open ? " open" : ""}`}>
      <h2>
        <button
          type="button"
          className="fc-btn"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={wide ? undefined : open}
          aria-controls={wide ? undefined : id}
          tabIndex={wide ? -1 : undefined}
        >
          {title}
          <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true">
            <path d="M6 1v10M1 6h10" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
        </button>
      </h2>
      <div className="fc-list" id={id}>{children}</div>
    </div>
  );
}
