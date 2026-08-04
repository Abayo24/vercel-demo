import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import { WishlistProvider } from "@/lib/wishlist-context";
import { ThemeProvider } from "@/lib/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloatButton } from "@/components/whatsapp-float-button";
import { StickyCartBar } from "@/components/sticky-cart-bar";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://nguvuke.co.ke";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "NguvuKE — Genuine Supplements for Kenyan Athletes",
    template: "%s | NguvuKE",
  },
  description:
    "Shop whey protein, creatine, pre-workout, vitamins and more. Genuine brands, prices in KES, delivery countrywide, orders confirmed on WhatsApp.",
  keywords: ["supplements Kenya", "whey protein Nairobi", "creatine Kenya", "pre workout Kenya", "NguvuKE"],
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: SITE_URL,
    siteName: "NguvuKE",
    title: "NguvuKE — Genuine Supplements for Kenyan Athletes",
    description: "Shop supplements online in Kenya. Genuine brands, KES pricing, orders confirmed on WhatsApp.",
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "NguvuKE" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NguvuKE — Genuine Supplements for Kenyan Athletes",
    description: "Shop supplements online in Kenya. Genuine brands, KES pricing, orders confirmed on WhatsApp.",
    images: ["/og-image.svg"],
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NguvuKE",
  url: SITE_URL,
  logo: `${SITE_URL}/og-image.svg`,
  description: "Genuine supplements for Kenyan athletes, ordered and confirmed over WhatsApp.",
  address: { "@type": "PostalAddress", addressCountry: "KE", addressLocality: "Nairobi" },
};

// Prevents a flash of the wrong theme before React hydrates.
const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('nguvuke_theme');
    var theme = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    if (theme === 'dark') document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${plexMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider>
          <CartProvider>
            <WishlistProvider>
              <SiteHeader />
              <main id="main-content" className="pb-16 md:pb-0">
                {children}
              </main>
              <SiteFooter />
              <WhatsAppFloatButton />
              <StickyCartBar />
            </WishlistProvider>
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
