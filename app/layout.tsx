import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono, Pacifico } from "next/font/google";
import "./globals.css";
import "./shared.css";
import Header from "./components/Header";
import OrderNowButton from "./components/OrderNowButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const pacifico = Pacifico({
  weight: "400",
  variable: "--font-pacifico",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.wafflecastle.in"),
  title: "Waffle Castle | Royal Waffles & Premium Dessert Cafe in India",
  description:
    "Taste the royal waffle experience at Waffle Castle. Explore delicious waffles, pancakes, shakes, and desserts made with premium ingredients.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Waffle Castle | Royal Waffles & Premium Dessert Cafe in India",
    description:
      "Taste the royal waffle experience at Waffle Castle. Explore delicious waffles, pancakes, shakes, and desserts made with premium ingredients.",
    url: "/",
    siteName: "Waffle Castle",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/waffle-castle-india-stores-banner.jpg",
        alt: "Waffle Castle - Royal Waffles & Dessert Cafe in India",
      },
    ],
  },
  icons: {
    icon: "/images/logo.png",
  },
  verification: {
    google: "a1HeiD6QmT_u3_CfCwUgED3v8TdcHxJu0oHH73g2VR8",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.wafflecastle.in/#organization",
  name: "Waffle Castle",
  alternateName: "Waffle Castle Official",
  url: "https://www.wafflecastle.in/",
  logo: {
    "@type": "ImageObject",
    url: "https://www.wafflecastle.in/images/logo.png",
  },
  image: "https://www.wafflecastle.in/images/logo.png",
  description:
    "Waffle Castle is India's royal waffle brand, serving waffles, mini pancakes, shakes, waffle sticks and desserts made with premium ingredients, with 120+ stores across India.",
  foundingDate: "2023-12",
  email: "info@wafflecastle.in",
  telephone: "+91-95377-88817",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Titanium Business Park, D-Block, 9th Floor, Near Railway Under Bridge, Makarba",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    postalCode: "380051",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "Country",
    name: "India",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91-95377-88817",
      email: "info@wafflecastle.in",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Gujarati"],
    },
  ],
  sameAs: [
    "https://www.facebook.com/wafflecastleofficial",
    "https://www.instagram.com/waffle_castle_official/",
    "https://www.youtube.com/@WaffleCastle",
    "https://x.com/Waffle_castle",
    "https://www.linkedin.com/company/waffle-castle-official/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${pacifico.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-QT60PJ072E"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-QT60PJ072E');
          `}
        </Script>
        <Header />
        {children}
        <OrderNowButton />
      </body>
    </html>
  );
}
