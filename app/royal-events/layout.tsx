import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Royal Events & Celebrations | Waffle Castle Cafe Moments",
  description:
    "Explore Waffle Castle events, store launches, midnight dessert crawls, birthday celebrations, and special tastings hosted across our waffle cafes.",
  alternates: {
    canonical: "/royal-events",
  },
  openGraph: {
    title: "Royal Events & Celebrations | Waffle Castle Cafe Moments",
    description:
      "Explore Waffle Castle events, store launches, midnight dessert crawls, birthday celebrations, and special tastings hosted across our waffle cafes.",
    url: "/royal-events",
    siteName: "Waffle Castle",
    type: "website",
    images: [{ url: "/images/waffle-castle-event-crowd.jpg", alt: "Waffle Castle Royal Events" }],
  },
};

const royalEventsJsonLd = {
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
      name: "Royal Events",
      item: "https://www.wafflecastle.in/royal-events",
    },
  ],
};

export default function RoyalEventsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(royalEventsJsonLd) }}
      />
      {children}
    </>
  );
}
