import { getSiteConfig } from "@/lib/content";
import { constructMetadata, buildBreadcrumbListJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { VedicCenterBackground } from "@/components/ui/VedicCenterBackground";

export const metadata = constructMetadata({
  title: "Terms of Service",
  description: "Terms of service and ceremonial priesthood booking conditions.",
  pathname: "/terms",
  noindex: true,
});

export default function TermsPage() {
  const site = getSiteConfig();

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Terms of Service" },
  ];

  const breadcrumbsJsonLd = buildBreadcrumbListJsonLd([
    { name: "Home", url: "/" },
    { name: "Terms", url: "/terms" },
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
            Terms of Service
          </h1>

          <div className="prose-editorial bg-warm-white p-8 md:p-12 rounded-2xl border border-sand/80 shadow-xs text-sm md:text-base text-charcoal/80 space-y-6">
            <p>
              Welcome to {site.brandName}. By accessing this website or engaging our Acharyas for wedding ceremonies, you agree to the terms outlined below.
            </p>

            <h2 className="font-heading text-xl text-charcoal font-semibold mt-6 mb-2">
              1. Priesthood Services & Shastric Integrity
            </h2>
            <p>
              Our Acharyas conduct authentic Hindu Vedic rites in accordance with traditional shastras. We accommodate family customs and regional variations upon mutual agreement during pre-wedding consultations.
            </p>

            <h2 className="font-heading text-xl text-charcoal font-semibold mt-6 mb-2">
              2. Bookings & Muhurat Timings
            </h2>
            <p>
              Ceremony dates and auspicious muhurats are reserved only upon direct mutual confirmation via WhatsApp/phone. Vedic ceremonies depend heavily on exact cosmic timings; we urge families to maintain punctual ceremony starts on the auspicious day.
            </p>

            <h2 className="font-heading text-xl text-charcoal font-semibold mt-6 mb-2">
              3. Venue Suitability & Permissions
            </h2>
            <p>
              While we provide verified guidance on venues, families must ensure their booked venue allows open-flame havan (sacred fire) and appropriate mandap setups. We are not responsible for venue-imposed restrictions unknown to us.
            </p>

            <h2 className="font-heading text-xl text-charcoal font-semibold mt-6 mb-2">
              4. Pure Samagri Provision
            </h2>
            <p>
              When turnkey samagri packages are requested, our team supplies authentic, organic pooja materials. Any special family heirloom items or bridal jewelry must be safeguarded directly by the family.
            </p>

            <h2 className="font-heading text-xl text-charcoal font-semibold mt-6 mb-2">
              5. Governing Law
            </h2>
            <p>
              These terms are governed by the laws of India, with primary jurisdiction in Pune, Maharashtra.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
