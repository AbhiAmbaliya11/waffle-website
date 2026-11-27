import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Waffle Castle Blog | Sweet Stories, Recipes & Cafe News",
  description:
    "Read the Waffle Castle blog for waffle wisdom, behind-the-scenes stories, new flavor launches, dessert guides, and the latest updates from our cafes.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Waffle Castle Blog | Sweet Stories, Recipes & Cafe News",
    description:
      "Read the Waffle Castle blog for waffle wisdom, behind-the-scenes stories, new flavor launches, dessert guides, and the latest updates from our cafes.",
    url: "/blog",
    siteName: "Waffle Castle",
    type: "website",
    images: [{ url: "/images/waffle-main.png", alt: "Waffle Castle Blog" }],
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
