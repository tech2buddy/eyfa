/**
 * Photos are served from this site (public/photos) as compressed WebP, not hot-linked from Pexels:
 * one less connection to an overseas server, cached at the edge with the rest of the site.
 * Each entry lists the widths that exist as /photos/<id>-<width>.webp. Credits: PHOTO-CREDITS.md.
 */
const PHOTOS: Record<string | number, readonly number[]> = {
  // EYFA's own photos (supplied by the client)
  "eyfa-egg-trays": [640, 1024, 1440],
  "eyfa-layer-house": [640, 1024, 1440],
  "eyfa-chicks-feed": [640, 1024],
  "eyfa-soil": [640, 1024, 1440],
  // EYFA's own field photos, polished and upscaled (home hero)
  "eyfa-sunflowers": [640, 1024, 1600, 2400],
  "eyfa-farmer-sunflowers": [640, 1024, 1440, 1920],
  "eyfa-tractor-township": [640, 1024, 1600, 2400],
  "eyfa-tractor-railway": [640, 1024, 1600, 2400],
  // Pexels
  6508542: [640, 1024, 1600, 2400],
  29091325: [640, 1024, 1600, 2400],
  7456786: [640, 1024, 1600, 2400],
  11588032: [640, 1024, 1600, 2400],
  5028047: [640, 1024, 1600, 2400],
  13834206: [640, 1024, 1600, 2400],
  3049057: [640, 1024, 1600],
  7781984: [640, 1024, 1600],
  20518741: [640, 1024, 1600],
  35878137: [640, 1024, 1600],
  4530413: [640, 1024, 1600, 2400],
  6511178: [640, 1024, 1333],
  8761332: [640, 1024, 1600],
  30677598: [640, 1024, 1600],
  31182328: [640, 1024, 1600],
  31472079: [640, 1024, 1600],
  31560885: [640, 1024, 1600, 2400],
  32721023: [640, 1024, 1600],
  36718185: [640, 1024, 1600, 2400],
};

export type PhotoId = string | number;

const widthsOf = (id: PhotoId) => {
  const w = PHOTOS[id];
  if (!w) throw new Error(`Photo ${id} is not in public/photos. Add it and list it in lib/photos.ts.`);
  return w;
};

/** URL of the smallest stored size that is at least `w` wide (or the largest there is). */
export const px = (id: PhotoId, w: number) => {
  const widths = widthsOf(id);
  const best = widths.find((x) => x >= w) ?? widths[widths.length - 1];
  return `/photos/${id}-${best}.webp`;
};

/** srcset with every stored size; the browser picks the right one from `sizes`. */
export const srcSet = (id: PhotoId) =>
  widthsOf(id).map((w) => `/photos/${id}-${w}.webp ${w}w`).join(", ");
