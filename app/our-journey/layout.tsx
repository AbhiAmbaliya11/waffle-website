import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Journey | The Royal Story Behind Waffle Castle India",
  description:
    "Discover the royal story of Waffle Castle—from a single waffle dream to a growing dessert cafe chain crafting crispy Belgian waffles and sweet moments.",
  alternates: {
    canonical: "/our-journey",
  },
  openGraph: {
    title: "Our Journey | The Royal Story Behind Waffle Castle India",
    description:
      "Discover the royal story of Waffle Castle—from a single waffle dream to a growing dessert cafe chain crafting crispy Belgian waffles and sweet moments.",
    url: "/our-journey",
    siteName: "Waffle Castle",
    type: "website",
    images: [{ url: "/images/waffle-castle-royal-waffle-post.png", alt: "Our Journey - Waffle Castle" }],
  },
};

export default function OurJourneyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
