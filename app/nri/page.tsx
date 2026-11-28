import { constructMetadata, buildBreadcrumbListJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import CtaBlock from "@/components/whatsapp/CtaBlock";
import PlanCeremonyButton from "@/components/layout/PlanCeremonyButton";
import CtaButton from "@/components/whatsapp/CtaButton";
import { VedicCenterBackground } from "@/components/ui/VedicCenterBackground";

export const metadata = constructMetadata({
  title: "NRI Vedic Wedding Ceremonies in India — Remote Planning & Fluent English Guidance",
  description:
    "Seamless Vedic wedding ceremony planning for NRI families across USA, UK, Canada, Australia, and UAE. Flexible time zones, lucid English explanations, and turnkey samagri.",
  pathname: "/nri",
});

const NRI_ADVANTAGES = [
  {
    iconPath: "M12 2C8.7 2 6 4.7 6 8c0 4.5 6 12 6 12s6-7.5 6-12c0-3.3-2.7-6-6-6Zm0 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z",
    heading: "Flexible Time Zone Coordination",
    body: "Our team accommodates consultations across EST, PST, GMT, AEST, and GST. Communicate seamlessly via scheduled WhatsApp calls or video meetings.",
  },
  {
    iconPath: "M12 2C2 2 2 8 12 8 22 8 22 2 12 2ZM2 12C2 12 4 20 12 20 20 20 22 12 22 12M2 16C2 16 4 22 12 22 20 22 22 16 22 16",
    heading: "Fluent Bilingual English Explanations",
    body: "Vedic vows and Saptapadi promises are translated in real-time. International spouses, multicultural guests, and younger relatives understand and cherish every sacred moment.",
  },
  {
    iconPath: "M12 2 L4 5 L4 11 C4 15.4 7.4 19.5 12 21 C16.6 19.5 20 15.4 20 11 L20 5 Z M8 12 L10.5 14.5 L16 9",
    heading: "Turnkey Samagri & Setup",
    body: "Zero shopping lists for visiting families. We bring all organic pooja items, sacred wood, copper havan kund, fresh flowers, and protective flooring directly to the venue.",
  },
];

const ROADMAP_STEPS = [
  {
    step: "01",
    label: "Virtual Muhurat",
    title: "Kundali & Date Alignment",
    body: "Submit birth details online for auspicious muhurat selection before locking in venue and flight dates.",
  },
  {
    step: "02",
    label: "Video Consultation",
    title: "Family Custom Review",
    body: "Join a Zoom call with our lead Acharya to discuss ancestral gotras, blended traditions, and guest requirements.",
  },
  {
    step: "03",
    label: "Digital Dossier",
    title: "Bilingual Ceremony Book",
    body: "Receive a custom digital booklet with step-by-step ceremony rituals, translations, and dress guidelines.",
  },
  {
    step: "04",
    label: "Day of Ceremony",
    title: "Flawless On-Site Presence",
    body: "Acharyas arrive early to prepare the mandap, coordinate with resort staff, and conduct an inspiring ritual.",
  },
];

export default function NriPage() {

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "NRI Families" },
  ];

  const breadcrumbsJsonLd = buildBreadcrumbListJsonLd([
    { name: "Home", url: "/" },
    { name: "NRI Families", url: "/nri" },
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
          {/* Hero */}
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-gold/60" />
              <span className="eyebrow">Global Families & Indian Heritage</span>
            </div>
            <h1 className="display-h1 text-charcoal mb-6">
              Vedic Wedding Ceremonies for{" "}
              <em className="italic text-vermilion">NRI Families</em>
            </h1>
            <p className="text-charcoal/80 text-base md:text-lg leading-relaxed font-body">
              Planning your wedding in India from thousands of miles away requires unwavering trust, responsive
              communication, and absolute cultural clarity. We bridge the distance so you can celebrate without anxiety.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <PlanCeremonyButton />
              <CtaButton
                text="Chat on WhatsApp"
                context="NRI Family Consultation"
                className="px-6 py-3.5 rounded-full border border-charcoal/20 bg-warm-white text-charcoal font-medium hover:border-gold hover:text-gold transition-colors text-sm"
              />
            </div>
          </div>

          {/* Key NRI Advantages Grid */}
          <section className="mb-20">
            <h2 className="display-h2 text-charcoal mb-8">
              Designed Specifically for International Couples
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {NRI_ADVANTAGES.map((adv) => (
                <div key={adv.heading} className="p-8 rounded-2xl bg-warm-white border border-sand/80 shadow-xs flex flex-col">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mb-6">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-gold"
                      aria-hidden="true"
                    >
                      <path d={adv.iconPath} />
                    </svg>
                  </div>
                  <h3 className="display-h3 text-charcoal mb-3 text-xl">{adv.heading}</h3>
                  <p className="text-sm text-charcoal/70 leading-relaxed font-body">{adv.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Remote Planning Steps */}
          <section className="mb-20 p-8 md:p-12 rounded-2xl bg-warm-white border border-sand/80 shadow-xs">
            <h2 className="display-h2 text-charcoal mb-8">
              Our 4-Stage Remote Planning Roadmap
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {ROADMAP_STEPS.map((step) => (
                <div key={step.step} className="p-5 rounded-xl bg-ivory/60 border border-sand/60">
                  <span className="text-xs font-mono text-gold mb-2 block">{step.step}. {step.label}</span>
                  <h3 className="font-heading font-medium text-lg text-charcoal mb-2">{step.title}</h3>
                  <p className="text-xs text-charcoal/70 leading-relaxed font-body">{step.body}</p>
                </div>
              ))}
            </div>
          </section>

          <CtaBlock
            heading="Plan Your Sacred Indian Wedding from Abroad"
            subheading="Send us a WhatsApp message with your current time zone and wedding city. Our coordinator will schedule a convenient call."
            context="NRI Wedding Inquiry"
          />
        </div>
      </div>
    </>
  );
}
