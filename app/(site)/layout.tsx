import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { Header } from "@/components/eyfa/Header";
import { Footer } from "@/components/eyfa/Footer";
import { RevealScript } from "@/components/RevealScript";
import { TopBar } from "@/components/eyfa/TopBar";
import { EYFA } from "@/lib/eyfa";
import "./eyfa.css";

// The EYFA organisation site (light, green and gold, from the logo).
// The GEYFSP programme pages and admin live in app/(programme) with their own dark look and their own root layout.
const sans = Geist({ variable: "--font-sans-geist", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(EYFA.url),
  title: { default: `${EYFA.name} (EYFA)`, template: "%s · EYFA" },
  description:
    "The Ekurhuleni Youth Farmers Association (EYFA) is a registered non-profit empowering young people in Ekurhuleni through agricultural education, skills, mentorship, entrepreneurship and access to opportunities.",
  icons: { icon: "/brand/favicon-64.png", apple: "/brand/apple-touch-icon.png" },
  // Share cards, descriptions and canonical links are set per page in lib/seo.ts.
};

export const viewport: Viewport = { themeColor: "#fafaf7", colorScheme: "light", viewportFit: "cover" };

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={sans.variable} suppressHydrationWarning>
      <head>
        <RevealScript />
      </head>
      <body className="e-body">
        <a className="e-skip" href="#main">Skip to content</a>
        <TopBar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
