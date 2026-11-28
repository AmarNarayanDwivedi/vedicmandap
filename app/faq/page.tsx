import { getFaqs } from "@/lib/content";
import { constructMetadata, buildBreadcrumbListJsonLd, buildFaqPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { FaqList } from "@/components/content/FaqList";
import CtaBlock from "@/components/whatsapp/CtaBlock";
import { VedicCenterBackground } from "@/components/ui/VedicCenterBackground";

export const metadata = constructMetadata({
  title: "Frequently Asked Questions — Vedic Wedding Ceremonies & Logistics",
  description:
    "Find answers to common questions regarding Vedic wedding ceremonies, Acharya dakshina, havan fire rules at venues, multilingual guidance, and booking timelines.",
  pathname: "/faq",
});

export default function FaqPage() {
  const { faqs } = getFaqs();

  // Group FAQs by category
  const categories = Array.from(new Set(faqs.map((f) => f.category || "General")));

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "FAQ" },
  ];

  const breadcrumbsJsonLd = buildBreadcrumbListJsonLd([
    { name: "Home", url: "/" },
    { name: "FAQ", url: "/faq" },
  ]);

  const faqPageJsonLd = buildFaqPageJsonLd(faqs);

  return (
    <>
      <JsonLd data={[breadcrumbsJsonLd, faqPageJsonLd]} />

      <div className="bg-[#FAF6EE]/75 backdrop-blur-xs py-8 border-b border-[#E2D5BE]/70">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      <div className="py-16 md:py-24 bg-transparent relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold mb-2 block">
              Clear Answers
            </span>
            <h1 className="font-heading font-semibold text-4xl sm:text-5xl text-charcoal tracking-tight mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-charcoal/80 text-base md:text-lg leading-relaxed">
              Everything you need to know about our Vedic marriage rites, travel coordination, samagri sourcing, and ceremony bookings.
            </p>
          </div>

          <div className="space-y-16 mb-20">
            {categories.map((cat) => {
              const categoryFaqs = faqs.filter((f) => (f.category || "General") === cat);
              return (
                <section key={cat} className="p-8 rounded-2xl bg-warm-white border border-sand/80 shadow-xs">
                  <h2 className="font-heading font-semibold text-2xl text-charcoal mb-6 pb-3 border-b border-sand/60">
                    {cat}
                  </h2>
                  <FaqList faqs={categoryFaqs} />
                </section>
              );
            })}
          </div>

          <CtaBlock
            heading="Still Have Questions About Your Wedding Rites?"
            subheading="Our Acharyas will gladly walk you through any tradition or shastric detail directly on WhatsApp."
            context="FAQ Page"
          />
        </div>
      </div>
    </>
  );
}
