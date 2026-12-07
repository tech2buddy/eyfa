import { Fragment, type ReactNode } from "react";

/**
 * Thin line icons for the "Where support goes" tiles, drawn on a 24px grid. They sit large and faded in the
 * tile background, so they are decorative (aria-hidden). Order matches SUPPORT_NEEDS in lib/eyfa.ts, then the
 * call-to-action tile.
 */
const PATHS: ReactNode[] = [
  // Land and infrastructure: a field under the sun
  <Fragment key="0">
    <path d="M3 19.5h18" />
    <path d="M3.5 19.5 9 11.5l3.6 4.6 2.4-2.9 5.5 6.3" />
    <circle cx="16.5" cy="6.5" r="2.2" />
  </Fragment>,
  // Tools and equipment: a wrench
  <path key="1" d="M14.7 6.3a4 4 0 0 0-5.3 5.2l-5.8 5.8a1.9 1.9 0 0 0 2.7 2.7l5.8-5.8a4 4 0 0 0 5.2-5.3l-2.5 2.5-2.3-.4-.4-2.3z" />,
  // Seeds and inputs: a sprout
  <Fragment key="2">
    <path d="M12 20v-8" />
    <path d="M12 12c0-3.6 2.5-6.2 6.6-6.2 0 3.9-2.6 6.2-6.6 6.2z" />
    <path d="M12 14.2c0-3-2.2-5.1-5.6-5.1 0 3.2 2.2 5.1 5.6 5.1z" />
    <path d="M7.5 20h9" />
  </Fragment>,
  // Poultry and livestock: an egg
  <path key="3" d="M12 3.2c-3.5 0-6.4 5.6-6.4 9.9a6.4 6.4 0 0 0 12.8 0c0-4.3-2.9-9.9-6.4-9.9z" />,
  // Training and mentorship: a mortarboard
  <Fragment key="4">
    <path d="M2.5 9 12 4.5 21.5 9 12 13.5z" />
    <path d="M6.5 11v4.5c1.6 1.6 3.4 2.3 5.5 2.3s3.9-.7 5.5-2.3V11" />
    <path d="M21.5 9v5" />
  </Fragment>,
  // Transport and operations: a truck
  <Fragment key="5">
    <path d="M2.5 6.5h11v9h-11z" />
    <path d="M13.5 9.5h4l3 3.2v2.8h-7" />
    <circle cx="7" cy="17.6" r="1.9" />
    <circle cx="17" cy="17.6" r="1.9" />
  </Fragment>,
  // Business and markets: a rising chart
  <Fragment key="6">
    <path d="M3.5 20.5h17" />
    <path d="M6 17v-3M10.5 17v-5.5M15 17v-4M19.5 17V9" />
    <path d="M5 9.5l4.5-4 4 3 5.5-5" />
    <path d="M15.8 3.5H19v3.2" />
  </Fragment>,
  // Call to action: a heart
  <path key="7" d="M12 20s-7.2-4.5-7.2-10.1A4.1 4.1 0 0 1 12 7.3a4.1 4.1 0 0 1 7.2 2.6C19.2 15.5 12 20 12 20z" />,
];

export function NeedIcon({ index }: { index: number }) {
  const p = PATHS[index];
  if (!p) return null;
  return (
    <svg className="y-bento-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {p}
    </svg>
  );
}
