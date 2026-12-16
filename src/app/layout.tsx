import "@fontsource-variable/teko";
import "@fontsource-variable/dm-sans";
import "../styles/global.css";
import type { Metadata, Viewport } from "next";
import { site } from "../data/site";
import { asset, absolute } from "../lib/paths";

const title = `${site.name} — ${site.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  alternates: { canonical: absolute("") },
  icons: {
    icon: [asset("favicon.svg"), { url: asset("favicon-32.png"), sizes: "32x32" }],
    apple: asset("apple-touch-icon.png"),
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    title,
    description: site.description,
    url: absolute(""),
    images: [{ url: absolute("og-image.png"), width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description: site.description, images: [absolute("og-image.png")] },
};

export const viewport: Viewport = { themeColor: "#121212" };

const organization = {
  "@context": "https://schema.org",
  "@type": "Person",
  jobTitle: site.tagline,
  name: site.name,
  url: site.url,
  image: absolute("icon-512.png"),
  email: site.email,
  description: site.description,
  address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "BD" },
  sameAs: site.social.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
        <a href="#main" className="sr-only z-[100] bg-ink px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
