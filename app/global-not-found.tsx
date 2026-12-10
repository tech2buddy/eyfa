import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Header } from "@/components/eyfa/Header";
import { Footer } from "@/components/eyfa/Footer";
import { NotFoundBody } from "@/components/eyfa/NotFoundBody";
import "./(site)/eyfa.css";

// Addresses that match no page at all. The site has two root layouts (EYFA and GEYFSP), so this page brings its
// own html, fonts and styles, and uses the EYFA look.
const sans = Geist({ variable: "--font-sans-geist", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Page not found · EYFA",
  robots: { index: false, follow: true },
  icons: { icon: "/brand/favicon-64.png" },
};

export default function GlobalNotFound() {
  return (
    <html lang="en-ZA" className={sans.variable}>
      <body className="e-body">
        <Header />
        <main id="main">
          <NotFoundBody />
        </main>
        <Footer />
      </body>
    </html>
  );
}
