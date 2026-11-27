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

export default function RoyalEventsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
