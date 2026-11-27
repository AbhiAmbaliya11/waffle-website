import type { Metadata } from "next";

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

export default function CastleLocatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
