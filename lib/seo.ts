import type { Metadata } from "next";
import { EYFA, FOCUS_AREAS, SLOGAN, SOCIAL } from "@/lib/eyfa";
import { PROGRAMME } from "@/lib/config";
import { ABOUT, WHO_CAN_APPLY } from "@/lib/geyfsp-call";

/**
 * Search, sharing and structured data for every public page, in one place.
 * Everything here repeats facts already stated on the site; nothing is added that visitors cannot read themselves.
 */

/** Date of the last real content change, for the sitemap. Change it when page text changes (search engines ignore
 *  sitemaps whose dates move without the pages changing). */
export const CONTENT_UPDATED = "2026-12-10";

const SHARE = {
  eyfa: { url: "/brand/share-eyfa.jpg", width: 1200, height: 630, alt: `${EYFA.name} (${EYFA.short}): ${SLOGAN}` },
  geyfsp: { url: "/brand/share-geyfsp.jpg", width: 1200, height: 630, alt: `${PROGRAMME.short} ${PROGRAMME.year}: ${PROGRAMME.name}` },
} as const;

/** Title, description, canonical address and share card for one page. */
export function pageMeta({ path, title, description, share = "eyfa" }: {
  path: string;
  /** Leave out to use the layout's default title. */
  title?: string;
  description: string;
  share?: keyof typeof SHARE;
}): Metadata {
  const shareTitle =
    title ?? (share === "eyfa" ? `${EYFA.name} (${EYFA.short})` : `${PROGRAMME.short} ${PROGRAMME.year}: ${PROGRAMME.name}`);
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_ZA", siteName: EYFA.name, url: path, title: shareTitle, description, images: [SHARE[share]] },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [SHARE[share]] },
  };
}

type Node = Record<string, unknown>;
const ORG_ID = `${EYFA.url}/#organization`;
const SITE_ID = `${EYFA.url}/#website`;
const abs = (path: string) => `${EYFA.url}${path === "/" ? "/" : path}`;

/** Who EYFA is. The NPO number is added automatically once EYFA.npoNumber is set. */
export const ORGANIZATION: Node = {
  "@type": "NGO",
  "@id": ORG_ID,
  name: EYFA.name,
  alternateName: EYFA.short,
  url: `${EYFA.url}/`,
  email: EYFA.email,
  logo: { "@type": "ImageObject", url: `${EYFA.url}/brand/icon-512.png`, width: 512, height: 512 },
  image: `${EYFA.url}${SHARE.eyfa.url}`,
  slogan: SLOGAN,
  description:
    "A registered non-profit organisation that empowers and supports young people in Ekurhuleni to participate in agriculture through education, skills development, mentorship, entrepreneurship support and access to opportunities.",
  areaServed: { "@type": "AdministrativeArea", name: EYFA.areaFull },
  address: { "@type": "PostalAddress", addressLocality: "Ekurhuleni", addressRegion: "Gauteng", addressCountry: "ZA" },
  contactPoint: { "@type": "ContactPoint", contactType: "general enquiries", email: EYFA.email, areaServed: "ZA", availableLanguage: "en" },
  sameAs: SOCIAL.map((s) => s.url),
  knowsAbout: FOCUS_AREAS.map(([name]) => name),
  ...(EYFA.npoNumber ? { identifier: { "@type": "PropertyValue", propertyID: "NPO number", value: EYFA.npoNumber } } : {}),
};

/** The name Google shows above the web address. */
export const WEBSITE: Node = {
  "@type": "WebSite",
  "@id": SITE_ID,
  url: `${EYFA.url}/`,
  name: EYFA.name,
  alternateName: [EYFA.short, "eyfa.co.za"],
  inLanguage: "en-ZA",
  publisher: { "@id": ORG_ID },
};

export const GEYFSP_PROGRAMME: Node = {
  "@type": "EducationalOccupationalProgram",
  "@id": `${EYFA.url}/geyfsp#programme`,
  name: PROGRAMME.name,
  alternateName: [PROGRAMME.short, `${PROGRAMME.short} ${PROGRAMME.year}`],
  url: abs("/geyfsp"),
  description: ABOUT[0],
  image: `${EYFA.url}${SHARE.geyfsp.url}`,
  applicationDeadline: PROGRAMME.closesAt.slice(0, 10),
  programPrerequisites: WHO_CAN_APPLY.join(" "),
  provider: [
    { "@id": ORG_ID },
    { "@type": "Organization", name: "Bakwena Poultry and Livestock Farming (Pty) Ltd", url: "https://bakwenagroup.co.za" },
  ],
};

/** A page and its place in the site. `trail` is the path from the home page, e.g. [["Get Involved", "/get-involved"], ["Donate", "/get-involved/donate"]]. */
export function pageGraph({ type = "WebPage", description, trail, extra = [] }: {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  description: string;
  trail: readonly (readonly [name: string, path: string])[];
  extra?: Node[];
}): Node[] {
  const [name, path] = trail[trail.length - 1];
  const url = abs(path);
  return [
    {
      "@type": type,
      "@id": `${url}#webpage`,
      url,
      name,
      description,
      inLanguage: "en-ZA",
      isPartOf: { "@type": "WebSite", "@id": SITE_ID, name: EYFA.name, url: `${EYFA.url}/` },
      publisher: { "@type": "NGO", "@id": ORG_ID, name: EYFA.name, url: `${EYFA.url}/` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [["Home", "/"] as const, ...trail].map(([n, p], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: n,
        item: abs(p),
      })),
    },
    ...extra,
  ];
}

