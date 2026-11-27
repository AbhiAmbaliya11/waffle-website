import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Royal Menu | Waffles, Mini Pancakes & Shakes - Waffle Castle",
  description:
    "Explore the Waffle Castle royal menu featuring freshly crafted Belgian waffles, mini pancakes, waffle sticks, thick shakes, and signature desserts.",
  alternates: {
    canonical: "/royal-products",
  },
  openGraph: {
    title: "Royal Menu | Waffles, Mini Pancakes & Shakes - Waffle Castle",
    description:
      "Explore the Waffle Castle royal menu featuring freshly crafted Belgian waffles, mini pancakes, waffle sticks, thick shakes, and signature desserts.",
    url: "/royal-products",
    siteName: "Waffle Castle",
    type: "website",
    images: [{ url: "/images/waffle-menu.png", alt: "Waffle Castle Royal Menu" }],
  },
};

export default function RoyalProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
