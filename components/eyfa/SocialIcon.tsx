/** Official LinkedIn and Facebook glyphs, drawn in the colour of the text around them. */
const PATHS = {
  LinkedIn:
    "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z",
  Facebook:
    "M13.5 21.5v-8.02h2.7l.4-3.13h-3.1V8.36c0-.9.25-1.52 1.55-1.52h1.65v-2.8a22 22 0 0 0-2.4-.12c-2.4 0-4.03 1.46-4.03 4.14v2.3H7.57v3.12h2.7v8.02h3.23z",
} as const;

export function SocialIcon({ name }: { name: keyof typeof PATHS }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d={PATHS[name]} fill="currentColor" />
    </svg>
  );
}
