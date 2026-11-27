import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Awards & Achievements | Milestones at Waffle Castle India",
  description:
    "Explore Waffle Castle awards, milestones, and recognition—from serving over one million handcrafted waffles to eco-friendly and community initiatives.",
  alternates: {
    canonical: "/achievements",
  },
  openGraph: {
    title: "Awards & Achievements | Milestones at Waffle Castle India",
    description:
      "Explore Waffle Castle awards, milestones, and recognition—from serving over one million handcrafted waffles to eco-friendly and community initiatives.",
    url: "/achievements",
    siteName: "Waffle Castle",
    type: "website",
    images: [{ url: "/images/waffle-castle-india-stores-banner.jpg", alt: "Waffle Castle Awards and Achievements" }],
  },
};

export default function AchievementsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
