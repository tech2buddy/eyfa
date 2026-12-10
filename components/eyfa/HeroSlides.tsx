"use client";

import { useEffect, useState } from "react";
import { px, srcSet, type PhotoId } from "@/lib/photos";

export type Slide = { photo: PhotoId; alt: string; pos: string; posSm?: string };

const HOLD = 6500;

/**
 * Full-bleed photographs behind the home hero: each one fades in and drifts slowly closer, then hands over to the
 * next. A progress bar per photo shows where you are and lets you jump. Pauses while the tab is hidden, has a
 * pause button (moving content longer than five seconds must be stoppable), and stands still on the first photo
 * for people who ask for less motion.
 */
export function HeroSlides({ slides }: { slides: readonly Slide[] }) {
  // `prev` stays fully visible underneath while the next photo fades in on top, so two scenes never ghost into
  // each other at half strength.
  const [{ i, prev }, setPos] = useState({ i: 0, prev: -1 });
  const go = (n: number | ((cur: number) => number)) =>
    setPos((p) => {
      const next = typeof n === "function" ? n(p.i) : n;
      return next === p.i ? p : { i: next, prev: p.i };
    });
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setStill(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  useEffect(() => {
    if (paused || still) return;
    let t = setTimeout(function tick() {
      if (document.visibilityState === "visible") go((n) => (n + 1) % slides.length);
      t = setTimeout(tick, HOLD);
    }, HOLD);
    return () => clearTimeout(t);
  }, [paused, still, i, slides.length]);

  return (
    <div className={`hs${paused || still ? " is-paused" : ""}`}>
      <div className="hs-frames" aria-hidden="true">
        {slides.map((s, n) => (
          <img
            key={String(s.photo)}
            className={n === i ? "on" : n === prev ? "was" : undefined}
            src={px(s.photo, 1600)}
            srcSet={srcSet(s.photo)}
            sizes="(orientation: portrait) 135vh, 100vw"
            alt=""
            style={{ ["--pos" as string]: s.pos, ["--pos-sm" as string]: s.posSm ?? s.pos }}
            fetchPriority={n === 0 ? "high" : "low"}
            decoding="async"
          />
        ))}
      </div>
      <p className="hs-sr" aria-live="off">{slides[i].alt}</p>
      <div className="hs-ui">
        <div className="hs-bars" role="group" aria-label="Photos">
          {slides.map((s, n) => (
            <button
              key={String(s.photo)}
              type="button"
              className={n === i ? "on" : n < i ? "done" : undefined}
              aria-label={`Photo ${n + 1} of ${slides.length}: ${s.alt}`}
              aria-current={n === i || undefined}
              onClick={() => go(n)}
            >
              <span key={`${i}-${paused}`} style={{ animationDuration: `${HOLD}ms` }} />
            </button>
          ))}
        </div>
        {still ? null : (
          <button type="button" className="hs-pause" onClick={() => setPaused(!paused)} aria-label={paused ? "Play photos" : "Pause photos"}>
            {paused ? (
              <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor" /></svg>
            ) : (
              <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M4 2h3v12H4zM9 2h3v12H9z" fill="currentColor" /></svg>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
