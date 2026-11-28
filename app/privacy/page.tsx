import { getSiteConfig } from "@/lib/content";
import { constructMetadata, buildBreadcrumbListJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { VedicCenterBackground } from "@/components/ui/VedicCenterBackground";

export const metadata = constructMetadata({
  title: "Privacy Policy",
  description: "Privacy policy regarding family information, WhatsApp communications, and wedding ceremony coordination.",
  pathname: "/privacy",
  noindex: true,
});

export default function PrivacyPage() {
  const site = getSiteConfig();

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Privacy Policy" },
  ];

  const breadcrumbsJsonLd = buildBreadcrumbListJsonLd([
    { name: "Home", url: "/" },
    { name: "Privacy", url: "/privacy" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbsJsonLd} />

      <div className="bg-[#FAF6EE]/75 backdrop-blur-xs py-8 border-b border-sand/50">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      <div className="py-16 md:py-24 bg-transparent relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 md:px-6 relative z-10">
          <h1 className="font-heading font-semibold text-4xl text-charcoal mb-8">
            Privacy Policy
          </h1>

          <div className="prose-editorial bg-warm-white p-8 md:p-12 rounded-2xl border border-sand/80 shadow-xs text-sm md:text-base text-charcoal/80 space-y-6">
            <p>
              Your privacy and family sacred trust are paramount to us at {site.brandName}. This Privacy Policy explains our commitment to transparency regarding any information you share with us.
            </p>

            <h2 className="font-heading text-xl text-charcoal font-semibold mt-6 mb-2">
              1. Information We Collect
            </h2>
            <p>
              Our website does not require registration, login, or database account creation. When you reach out via WhatsApp or our enquiry sheet, we only receive the information you voluntarily submit (such as ceremony type, preferred dates, tradition, and venue location) to assist in your ceremony consultation.
            </p>

            <h2 className="font-heading text-xl text-charcoal font-semibold mt-6 mb-2">
              2. How We Use Ceremony Information
            </h2>
            <p>
              Any details you provide—including family gotras, birth details for muhurat calculation, or wedding venue logistics—are used solely by our Acharyas to plan and officiate your ceremony. We never sell, rent, or monetize personal information.
            </p>

            <h2 className="font-heading text-xl text-charcoal font-semibold mt-6 mb-2">
              3. WhatsApp Communications
            </h2>
            <p>
              Direct messages exchanged on WhatsApp are protected by WhatsApp&apos;s end-to-end encryption. We only use WhatsApp to answer your inquiries and coordinate your ceremonial rites.
            </p>

            <h2 className="font-heading text-xl text-charcoal font-semibold mt-6 mb-2">
              4. Analytics & Cookies
            </h2>
            <p>
              We may utilize minimal, privacy-respecting analytics to gauge website traffic and popular ceremony guides. No intrusive tracking cookies are utilized.
            </p>

            <h2 className="font-heading text-xl text-charcoal font-semibold mt-6 mb-2">
              5. Contact Us
            </h2>
            <p>
              If you have any questions about our privacy practices, you can connect with us directly on WhatsApp or via our contact page.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
