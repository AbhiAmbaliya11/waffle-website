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

const royalProductsJsonLd = {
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
      name: "Royal Products",
      item: "https://www.wafflecastle.in/royal-products",
    },
  ],
};

export default function RoyalProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(royalProductsJsonLd) }}
      />
      {children}
    </>
  );
}
