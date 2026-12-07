"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { px, srcSet, type PhotoId } from "@/lib/photos";

export type GalleryItem = {
  kicker: string;
  title: string;
  text: string;
  photo: PhotoId;
  alt: string;
  pos?: string;
};

/**
 * A row of large photo cards that scrolls sideways, as on Apple's cause pages. Each card has a "+" button that
 * reveals a short explanation over the photo. Swipe, scroll or use the arrow buttons.
 */
export function Gallery({ items, label }: { items: readonly GalleryItem[]; label: string }) {
  const uid = useId();
  const track = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, [measure]);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + 20), behavior: "smooth" });
  };

  return (
    <div className={`y-gallery${edge.start && edge.end ? " static" : ""}`}>
      <ul ref={track} className="y-gallery-track" aria-label={label} onScroll={measure}>
        {items.map((it, i) => {
          const isOpen = open === i;
          return (
            <li key={it.title} className={`y-gcard${isOpen ? " open" : ""}`}>
              <img
                src={px(it.photo, 1024)}
                srcSet={srcSet(it.photo)}
                sizes="(max-width: 734px) 84vw, 420px"
                alt={it.alt}
                style={it.pos ? { objectPosition: it.pos } : undefined}
                loading="lazy"
              />
              <div className="y-gcard-cap" aria-hidden={isOpen}>
                <span>{it.kicker}</span>
                <h3>{it.title}</h3>
              </div>
              <div className="y-gcard-more" id={`${uid}-${i}`} hidden={!isOpen}>
                <span>{it.kicker}</span>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
              </div>
              <button
                type="button"
                className="y-plus"
                aria-expanded={isOpen}
                aria-controls={`${uid}-${i}`}
                aria-label={isOpen ? `Close: ${it.title}` : `More about ${it.title}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="e-wrap y-gallery-ctrl">
        <button type="button" className="y-arrow" onClick={() => step(-1)} disabled={edge.start} aria-label="Previous">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12 4l-6 6 6 6" /></svg>
        </button>
        <button type="button" className="y-arrow" onClick={() => step(1)} disabled={edge.end} aria-label="Next">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 4l6 6-6 6" /></svg>
        </button>
      </div>
    </div>
  );
}
