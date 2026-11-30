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

const franchiseJsonLd = [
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
        name: "Franchise",
        item: "https://www.wafflecastle.in/franchise",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What support does Waffle Castle provide to new franchise partners?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We provide end-to-end launch and ongoing support, including site feasibility audits, standard store layout design, kitchen staff training, raw material setup, POS billing software, online delivery registration, and grand opening marketing.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need prior food or cafe experience to own a franchise?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No prior F&B experience is required. Our standardized recipes, food training modules, daily consumption trackers, and regular quality audits make operations easy to learn and manage.",
        },
      },
      {
        "@type": "Question",
        name: "What kind of location is ideal for a Waffle Castle outlet?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "High-footfall zones such as shopping malls, busy high streets, college hubs, and ground-floor storefronts with strong visibility work best. Our real estate team assists with location evaluation and feasibility checks.",
        },
      },
      {
        "@type": "Question",
        name: "How does Waffle Castle help with marketing and online delivery?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We support onboarding on major online delivery platforms, provide social media and ground marketing guidance, and help plan your grand opening event to build early local traction.",
        },
      },
      {
        "@type": "Question",
        name: "How can I get the investment details and ROI breakdown?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Fill out the franchise inquiry form on this page with your city, state, and preferred launch timeline. Our franchise team will connect with you directly to share format options, investment details, and ROI projections.",
        },
      },
    ],
  },
];

export default function FranchiseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(franchiseJsonLd) }}
      />
      {children}
    </>
  );
}
