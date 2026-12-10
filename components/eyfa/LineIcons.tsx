import { Fragment, type ReactNode } from "react";

/** Thin line icons on a 24px grid for the home page's pillars and focus areas. Decorative (aria-hidden). */
const ICONS: Record<string, ReactNode> = {
  // Education: an open book
  book: (
    <Fragment>
      <path d="M12 6.5C10.2 5 7.6 4.5 3.5 4.8v13c4.1-.3 6.7.2 8.5 1.7 1.8-1.5 4.4-2 8.5-1.7v-13c-4.1-.3-6.7.2-8.5 1.7z" />
      <path d="M12 6.5v13" />
    </Fragment>
  ),
  // Practical development: a spade
  spade: (
    <Fragment>
      <path d="M14.5 3.5l6 6" />
      <path d="M17.5 6.5l-6.8 6.8" />
      <path d="M10.7 13.3 7.4 10a1 1 0 0 0-1.4 0l-1.6 1.6c-1.7 1.7-1.7 6.3 0 8s6.3 1.7 8 0l1.6-1.6a1 1 0 0 0 0-1.4z" />
    </Fragment>
  ),
  // Mentorship: two people
  people: (
    <Fragment>
      <circle cx="8.5" cy="8" r="3" />
      <path d="M3 19.5c.4-3.3 2.6-5.3 5.5-5.3s5.1 2 5.5 5.3" />
      <circle cx="16.5" cy="9" r="2.5" />
      <path d="M15.2 14.4c.4-.1.8-.2 1.3-.2 2.4 0 4.2 1.7 4.5 4.6" />
    </Fragment>
  ),
  // Enterprise: a rising chart
  chart: (
    <Fragment>
      <path d="M3.5 20.5h17" />
      <path d="M5 16l4.5-4.5 3.5 3 6.5-7" />
      <path d="M15 7.5h4.5V12" />
    </Fragment>
  ),
  // Partnerships: linked rings
  link: (
    <Fragment>
      <circle cx="9" cy="12" r="5" />
      <circle cx="15" cy="12" r="5" />
    </Fragment>
  ),
  // Training: a mortarboard
  cap: (
    <Fragment>
      <path d="M2.5 9 12 4.5 21.5 9 12 13.5z" />
      <path d="M6.5 11v4.5c1.6 1.6 3.4 2.3 5.5 2.3s3.9-.7 5.5-2.3V11" />
      <path d="M21.5 9v5" />
    </Fragment>
  ),
  // Access to resources: a key
  key: (
    <Fragment>
      <circle cx="8" cy="15" r="4.2" />
      <path d="M11 12l8.5-8.5" />
      <path d="M16.5 6.5l2.5 2.5" />
      <path d="M14.5 8.5l2 2" />
    </Fragment>
  ),
  // Environmental sustainability: a leaf
  leaf: (
    <Fragment>
      <path d="M5 19c0-8.5 5.5-14 15-14 0 9.5-5.5 15-14 15" />
      <path d="M5 19.5c2.5-4.5 6-8 10-10.5" />
    </Fragment>
  ),
  // Crop production: a sprout
  sprout: (
    <Fragment>
      <path d="M12 20v-8" />
      <path d="M12 12c0-3.6 2.5-6.2 6.6-6.2 0 3.9-2.6 6.2-6.6 6.2z" />
      <path d="M12 14.2c0-3-2.2-5.1-5.6-5.1 0 3.2 2.2 5.1 5.6 5.1z" />
      <path d="M7.5 20h9" />
    </Fragment>
  ),
  // Poultry farming: an egg
  egg: <path d="M12 3.2c-3.5 0-6.4 5.6-6.4 9.9a6.4 6.4 0 0 0 12.8 0c0-4.3-2.9-9.9-6.4-9.9z" />,
  // Livestock farming: a barn
  barn: (
    <Fragment>
      <path d="M3.5 10 12 4l8.5 6v10.5h-17z" />
      <path d="M9 20.5v-6h6v6" />
      <path d="M9 14.5l6 6M15 14.5l-6 6" />
    </Fragment>
  ),
  // Vision: an eye
  eye: (
    <Fragment>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="3" />
    </Fragment>
  ),
  // Mission: a target
  target: (
    <Fragment>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="0.8" />
    </Fragment>
  ),
};

export type LineIconName = keyof typeof ICONS;

export function LineIcon({ name, className }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      {ICONS[name]}
    </svg>
  );
}
