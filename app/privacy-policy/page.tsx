import type { Metadata } from "next";
import Footer from "../components/Footer";
import "./privacy-policy.css";

export const metadata: Metadata = {
  title: "Privacy Policy | Data Protection & Cookies - Waffle Castle",
  description:
    "Read Waffle Castle's Privacy Policy to learn how we collect, use, share, and protect your personal data in accordance with Indian data protection laws.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Data Protection & Cookies - Waffle Castle",
    description:
      "Read Waffle Castle's Privacy Policy to learn how we collect, use, share, and protect your personal data in accordance with Indian data protection laws.",
    url: "/privacy-policy",
    siteName: "Waffle Castle",
    type: "website",
    images: [{ url: "/images/logo.png", alt: "Waffle Castle Privacy Policy" }],
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <main className="privacy-page">
        <div className="privacy-container">
          <header className="privacy-hero">
            <h1>
              Privacy <span>Policy</span>
            </h1>
          </header>

          <article className="privacy-card">
            <section className="privacy-section">
              <h2>1. Introduction</h2>
              <p>
                Welcome to Waffle Castle. We respect your privacy and are committed to protecting
                your personal data. This Privacy Policy explains what information we collect when you
                visit{" "}
                <a href="https://www.wafflecastle.in/" target="_blank" rel="noopener noreferrer">
                  https://www.wafflecastle.in/
                </a>{" "}
                (the &ldquo;Website&rdquo;), contact us, join our rewards program, subscribe to our
                updates, or enquire about a franchise, and how we use, share and protect that
                information.
              </p>
              <p>
                By using the Website, you agree to the practices described in this policy. If you do
                not agree, please do not use the Website.
              </p>
              <p>
                This policy is written in line with the Information Technology Act, 2000, the
                Information Technology (Reasonable Security Practices and Procedures and Sensitive
                Personal Data or Information) Rules, 2011, and the Digital Personal Data Protection
                Act, 2023 of India.
              </p>
            </section>

            <section className="privacy-section">
              <h2>2. Information We Collect</h2>
              <h3>Information you give us directly</h3>
              <ul>
                <li>
                  <strong>Contact form:</strong> your full name, email address, phone number and the
                  message you write.
                </li>
                <li>
                  <strong>Newsletter (&ldquo;Join the Kingdom&rdquo;):</strong> your email address.
                </li>
                <li>
                  <strong>Loyalty rewards and birthday offers:</strong> your name, phone number,
                  email address and, where you choose to share it, your date of birth.
                </li>
                <li>
                  <strong>Franchise and event enquiries:</strong> your name, contact details, city or
                  preferred location, business details and any other information you include in your
                  enquiry.
                </li>
              </ul>

              <h3>Information collected automatically</h3>
              <ul>
                <li>
                  Device and browser type, operating system, IP address, pages visited, time spent on
                  pages, referring website and general location (city or region level).
                </li>
                <li>Cookies and similar technologies, as described in Section 5.</li>
              </ul>

              <p>
                We do not knowingly collect sensitive personal data such as passwords, financial
                account details or health information through the Website. Please do not send us
                such information in your messages.
              </p>
            </section>

            <section className="privacy-section">
              <h2>3. How We Use Your Information</h2>
              <p>We use your information to:</p>
              <ul>
                <li>Respond to your questions, orders, feedback and requests.</li>
                <li>
                  Run our loyalty rewards program, including stamps, free waffle rewards and birthday
                  offers.
                </li>
                <li>
                  Send you offers, new menu launches and updates, if you have subscribed. You can
                  unsubscribe at any time.
                </li>
                <li>Process and respond to franchise and event enquiries.</li>
                <li>Improve the Website, our menu and our services through analytics.</li>
                <li>
                  Keep the Website secure, prevent fraud and misuse, and comply with legal
                  obligations.
                </li>
              </ul>
            </section>

            <section className="privacy-section">
              <h2>4. Legal Basis for Processing</h2>
              <p>
                We process your personal data based on your consent (for example, when you submit a
                form or subscribe to updates), to perform a request you make to us, to comply with
                applicable law, and for legitimate purposes permitted under Indian law. You may
                withdraw your consent at any time as explained in Section 9.
              </p>
            </section>

            <section className="privacy-section">
              <h2>5. Cookies and Similar Technologies</h2>
              <p>
                We use cookies and similar technologies to make the Website work, remember your
                preferences, and understand how visitors use it. Cookies are small text files stored
                on your device.
              </p>
              <ul>
                <li>Essential cookies keep the Website functioning properly.</li>
                <li>Analytics cookies help us understand traffic and improve performance.</li>
                <li>
                  Third-party cookies may be set by embedded services such as Instagram, YouTube and
                  Google.
                </li>
              </ul>
              <p>
                You can control or delete cookies through your browser settings. Disabling some
                cookies may affect how parts of the Website work.
              </p>
            </section>

            <section className="privacy-section">
              <h2>6. Third-Party Services and Links</h2>
              <p>
                The Website may contain links to, or embedded content from, third-party platforms
                including Instagram, Facebook, YouTube, X (Twitter) and LinkedIn, as well as
                delivery and ordering partners. These services have their own privacy policies and
                we are not responsible for their practices. We encourage you to read their policies
                before sharing personal information with them.
              </p>
              <p>
                We may also use trusted service providers, such as website hosting, analytics, email
                delivery and customer support tools, who process data on our behalf and only for the
                purposes we specify.
              </p>
            </section>

            <section className="privacy-section">
              <h2>7. How We Share Information</h2>
              <p>We do not sell your personal data. We may share it only:</p>
              <ul>
                <li>
                  With service providers who help us operate the Website and our business, under
                  confidentiality obligations.
                </li>
                <li>
                  With our franchise partners and store teams, where needed to fulfil your request,
                  such as a rewards or event enquiry.
                </li>
                <li>
                  When required by law, court order or government authority, or to protect our rights,
                  safety and property.
                </li>
                <li>
                  In connection with a merger, acquisition or sale of business assets, in which case
                  we will ensure your information remains protected.
                </li>
              </ul>
            </section>

            <section className="privacy-section">
              <h2>8. Data Retention and Security</h2>
              <p>
                We keep your personal data only for as long as needed for the purposes described in
                this policy, or as required by law. When it is no longer needed, we delete or
                anonymise it.
              </p>
              <p>
                We use reasonable technical and organisational safeguards to protect your information
                against unauthorised access, loss or misuse. However, no method of transmission over
                the internet is completely secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section className="privacy-section">
              <h2>9. Your Rights and Choices</h2>
              <p>Subject to applicable law, you have the right to:</p>
              <ul>
                <li>Access the personal data we hold about you.</li>
                <li>Correct or update inaccurate or incomplete data.</li>
                <li>Request deletion of your personal data.</li>
                <li>
                  Withdraw your consent at any time, including unsubscribing from marketing emails
                  using the link in any message.
                </li>
                <li>
                  Nominate another person to exercise your rights in case of death or incapacity.
                </li>
                <li>Raise a grievance about how your data is handled.</li>
              </ul>
              <p>
                To exercise any of these rights, email us at{" "}
                <a href="mailto:info@wafflecastle.in">info@wafflecastle.in</a>. We may need to verify
                your identity before acting on your request.
              </p>
            </section>

            <section className="privacy-section">
              <h2>10. Children&apos;s Privacy</h2>
              <p>
                The Website is not directed at children under 18 years of age, and we do not
                knowingly collect personal data from them without verifiable consent from a parent or
                legal guardian. If you believe a child has given us personal data, please contact us
                and we will delete it.
              </p>
            </section>

            <section className="privacy-section">
              <h2>11. Offers and Promotions</h2>
              <p>
                Offers shown on the Website, such as student discounts, birthday rewards and loyalty
                stamps, may require you to share limited personal information or show identification
                in store. This information is used only to verify and apply the offer.
              </p>
            </section>

            <section className="privacy-section">
              <h2>12. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. When we do, we will change the
                effective date at the top of this page. We encourage you to review it periodically.
                Continued use of the Website after changes means you accept the updated policy.
              </p>
            </section>

            <section className="privacy-section">
              <h2>13. Grievance Officer and Contact Us</h2>
              <p>
                If you have questions, concerns or complaints about this Privacy Policy or how your
                data is handled, please contact us:
              </p>
              <div className="privacy-contact-box">
                <p>
                  <strong>Waffle Castle</strong>
                  <br />
                  Titanium Business Park, D-Block, 9th Floor, Near Railway Under Bridge, Makarba,
                  Ahmedabad, Gujarat 380051, India
                </p>
                <p>
                  <strong>Email:</strong>{" "}
                  <a href="mailto:info@wafflecastle.in">info@wafflecastle.in</a> &nbsp;|&nbsp;{" "}
                  <strong>Phone:</strong> <a href="tel:+919537788817">+91 95377 88817</a>
                </p>

              </div>
              <p>
                We aim to acknowledge complaints promptly and resolve them within a reasonable time,
                as required by applicable law.
              </p>
            </section>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
