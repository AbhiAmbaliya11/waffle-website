import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Waffle Franchise in India | Low Investment | Waffle Castle",
  description:
    "Start a Waffle Castle franchise in India with low investment, high ROI, a proven QSR business model, and end-to-end launch and marketing support.",
  alternates: {
    canonical: "/franchise",
  },
  openGraph: {
    title: "Waffle Franchise in India | Low Investment | Waffle Castle",
    description:
      "Start a Waffle Castle franchise in India with low investment, high ROI, a proven QSR business model, and end-to-end launch and marketing support.",
    url: "/franchise",
    siteName: "Waffle Castle",
    type: "website",
    images: [{ url: "/images/waffle-castle-india-stores-banner.jpg", alt: "Waffle Castle Franchise" }],
  },
};

export default function FranchiseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
