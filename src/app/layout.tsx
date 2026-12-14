import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { HeadScript } from "@/components/layout/HeadScript";
import { Nav } from "@/components/layout/Nav";
import { Preloader } from "@/components/layout/Preloader";
import { SkipLink } from "@/components/layout/SkipLink";
import { Cursor } from "@/components/ui/Cursor";
import { EasterEggs } from "@/components/ui/EasterEggs";
import { ParallaxController } from "@/components/ui/ParallaxController";
import { site } from "@/lib/site";
import { SmoothScrollProvider } from "@/providers/SmoothScrollProvider";
import { ToastProvider } from "@/providers/ToastProvider";
import { TransitionProvider } from "@/providers/TransitionProvider";
import "@/styles/globals.css";

const generalSans = localFont({
  src: [
    { path: "../fonts/GeneralSans-Variable.woff2", weight: "200 700", style: "normal" },
    { path: "../fonts/GeneralSans-VariableItalic.woff2", weight: "200 700", style: "italic" },
  ],
  variable: "--font-general-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const description = `${site.titleLong} based in ${site.location.city}. ${site.positioning}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.title}`,
    template: `%s — ${site.name}`,
  },
  description,
  authors: [{ name: site.name, url: site.links.linkedin }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    title: `${site.name} — ${site.title}`,
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: `${site.name} — ${site.title}`, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f2ee" },
    { media: "(prefers-color-scheme: dark)", color: "#2b2b2a" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.titleLong,
  email: `mailto:${site.email}`,
  url: site.url,
  sameAs: [site.links.linkedin],
  address: { "@type": "PostalAddress", addressLocality: site.location.city, addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "RemitBee India Pvt. Ltd." },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "St. Joseph's College (Autonomous), Trichy" },
    { "@type": "CollegeOrUniversity", name: "Jamal Mohamed College, Trichy" },
  ],
  knowsAbout: ["Product design", "UX research", "Design systems", "Enterprise UX", "Prototyping"],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${generalSans.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <HeadScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>
        <SkipLink />
        <SmoothScrollProvider>
          <ToastProvider>
            <TransitionProvider>
              <Preloader />
              <Nav />
              {/* Solid bg + z-10 so the sticky footer underneath is revealed like a curtain. */}
              <main id="main" tabIndex={-1} className="relative z-10 min-h-svh rounded-b-[calc(var(--radius)*2)] bg-bg outline-none">
                {children}
              </main>
              <Footer />
              <Cursor />
              <ParallaxController />
              <EasterEggs />
            </TransitionProvider>
          </ToastProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
