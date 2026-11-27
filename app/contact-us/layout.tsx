import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Waffle Castle | Store Inquiries, Support & Feedback",
  description:
    "Get in touch with Waffle Castle for store inquiries, franchise questions, feedback, or event bookings. Reach our team by phone, email, or message form.",
  alternates: {
    canonical: "/contact-us",
  },
  openGraph: {
    title: "Contact Waffle Castle | Store Inquiries, Support & Feedback",
    description:
      "Get in touch with Waffle Castle for store inquiries, franchise questions, feedback, or event bookings. Reach our team by phone, email, or message form.",
    url: "/contact-us",
    siteName: "Waffle Castle",
    type: "website",
    images: [{ url: "/images/logo.png", alt: "Contact Waffle Castle" }],
  },
};

export default function ContactUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
