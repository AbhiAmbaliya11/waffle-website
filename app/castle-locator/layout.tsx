import type { Metadata } from "next";
import fallbackStores from "./fallback_stores.json";

export const metadata: Metadata = {
  title: "Waffle Castle Locator | Find Nearest Waffle Cafe Near You",
  description:
    "Find your nearest Waffle Castle outlet across India. Search by city or location to get store addresses, directions, opening hours, and waffle cravings.",
  alternates: {
    canonical: "/castle-locator",
  },
  openGraph: {
    title: "Waffle Castle Locator | Find Nearest Waffle Cafe Near You",
    description:
      "Find your nearest Waffle Castle outlet across India. Search by city or location to get store addresses, directions, opening hours, and waffle cravings.",
    url: "/castle-locator",
    siteName: "Waffle Castle",
    type: "website",
    images: [{ url: "/images/waffle-castle-india-stores-banner.jpg", alt: "Waffle Castle Outlets" }],
  },
};

const flatStores = fallbackStores.flatMap((group) =>
  group.stores.map((store) => ({
    "@type": "Restaurant",
    name: `Waffle Castle - ${store.name}`,
    servesCuisine: "Waffles, Desserts, Pancakes, Milkshakes",
    url: store.link || "https://www.wafflecastle.in/castle-locator",
    parentOrganization: {
      "@id": "https://www.wafflecastle.in/#organization",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: store.address,
      addressLocality: group.city,
      addressCountry: "IN",
    },
  }))
);

const locatorJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.wafflecastle.in/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Castle Locator",
        item: "https://www.wafflecastle.in/castle-locator",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Waffle Castle Outlets in India",
    numberOfItems: flatStores.length,
    itemListElement: flatStores.map((store, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: store,
    })),
  },
];

export default function CastleLocatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(locatorJsonLd) }}
      />
      {children}
    </>
  );
}
