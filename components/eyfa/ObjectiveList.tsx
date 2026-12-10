"use client";

import { useEffect, useRef } from "react";

/**
 * The six objectives as disclosure rows. On phones they start folded (title only, tap to read) so the
 * dark section stays short; from tablet width up they are all open, as a plain list.
 */
export function ObjectiveList({ items }: { items: readonly (readonly [string, string])[] }) {
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const wide = matchMedia("(min-width: 735px)");
    const sync = () => list.current?.querySelectorAll("details").forEach((d) => (d.open = wide.matches));
    sync();
    wide.addEventListener("change", sync);
    return () => wide.removeEventListener("change", sync);
  }, []);
  return (
    <ol ref={list} className="hm-obj-list">
      {items.map(([title, text], i) => (
        <li key={title} className="rv">
          <details>
            <summary>
              <span className="hm-obj-n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <span className="hm-obj-plus" aria-hidden="true" />
            </summary>
            <p>{text}</p>
          </details>
        </li>
      ))}
    </ol>
  );
}
