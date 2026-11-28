import { getSiteConfig } from "@/lib/content";
import { constructMetadata, buildBreadcrumbListJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PlanCeremonyButton from "@/components/layout/PlanCeremonyButton";
import CtaButton from "@/components/whatsapp/CtaButton";
import { MessageCircle, MapPin, Phone, Mail, Clock, ShieldCheck } from "lucide-react";
import { VedicCenterBackground } from "@/components/ui/VedicCenterBackground";

export const metadata = constructMetadata({
  title: "Contact Our Vedic Acharyas — WhatsApp First Consultation",
  description:
    "Connect directly with our Vedic Acharyas on WhatsApp. Fast response for wedding ceremony planning, auspicious muhurat consultations, and venue coordination across India.",
  pathname: "/contact",
});

export default function ContactPage() {
  const site = getSiteConfig();

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Contact Us" },
  ];

  const breadcrumbsJsonLd = buildBreadcrumbListJsonLd([
    { name: "Home", url: "/" },
    { name: "Contact", url: "/contact" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbsJsonLd} />

      <div className="bg-[#FAF6EE]/75 backdrop-blur-xs py-8 border-b border-[#E2D5BE]/70">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      <div className="py-16 md:py-24 bg-transparent relative overflow-hidden">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold mb-2 block">
              Direct Priesthood Consultation
            </span>
            <h1 className="font-heading font-semibold text-4xl sm:text-5xl text-charcoal tracking-tight mb-4">
              Connect With Our Acharyas
            </h1>
            <p className="text-charcoal/80 text-base md:text-lg leading-relaxed">
              We respond promptly on WhatsApp to discuss auspicious muhurats, ceremony customs, samagri requirements, and venue arrangements. No complex forms or wait times.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
            {/* Primary WhatsApp Action Card */}
            <div className="lg:col-span-7 p-8 md:p-10 rounded-2xl bg-warm-white border border-sand/80 shadow-md">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-[#25D366]/15 text-[#25D366] flex items-center justify-center">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-heading font-semibold text-2xl text-charcoal">
                    Instant WhatsApp Consultation
                  </h2>
                  <p className="text-xs text-charcoal/60">
                    Typically responds within 2 hours
                  </p>
                </div>
              </div>

              <p className="text-sm text-charcoal/70 leading-relaxed mb-8">
                Click below to start a WhatsApp chat with our ceremony coordination team. You can send your approximate dates, venue city, and family tradition, or fill out our quick enquiry sheet.
              </p>

              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <PlanCeremonyButton />
                  <CtaButton
                    text="Open WhatsApp Directly"
                    context="Contact Page Direct"
                    className="flex-1 text-center py-3 px-6 rounded-md bg-[#25D366] hover:bg-[#20bd5a] text-white font-medium text-sm transition-colors shadow-xs"
                  />
                </div>
                <p className="text-xs text-charcoal/50 text-center">
                  No automated chatbots &bull; Direct conversation with knowledgeable ceremony planners
                </p>
              </div>

              <div className="mt-10 pt-8 border-t border-sand/60 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-charcoal/70">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
                  <span>No spam &bull; Strict family privacy</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gold shrink-0" />
                  <span>Consultations 8:00 AM – 9:00 PM IST</span>
                </div>
              </div>
            </div>

            {/* Base Office & Operational Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-8 rounded-2xl bg-warm-white border border-sand/80 shadow-xs">
                <h3 className="font-heading font-semibold text-xl text-charcoal mb-4">
                  Operational Base & Reach
                </h3>
                <div className="space-y-4 text-sm text-charcoal/80">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-charcoal">Primary Office:</strong>
                      <span>{site.baseCity}</span>
                      <p className="text-xs text-charcoal/60 mt-1">
                        Acharya teams travel pan-India for destination weddings.
                      </p>
                    </div>
                  </div>

                  {site.phone && (
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-gold shrink-0" />
                      <span>{site.phone}</span>
                    </div>
                  )}

                  {site.email && (
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-gold shrink-0" />
                      <span>{site.email}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-ivory/60 border border-sand">
                <h4 className="font-heading font-medium text-base text-charcoal mb-2">
                  Overseas / NRI Consultations
                </h4>
                <p className="text-xs text-charcoal/70 leading-relaxed">
                  For families residing outside India, we coordinate across US, UK, European, Australian, and Middle Eastern time zones via scheduled video consultations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
