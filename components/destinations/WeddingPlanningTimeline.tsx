import { Package, MapPin, MessageSquare, PhoneCall, CheckCircle2, Flame } from "lucide-react";

interface WeddingPlanningTimelineProps {
  locationName: string;
}

export function WeddingPlanningTimeline({ locationName }: WeddingPlanningTimelineProps) {
  const steps = [
    {
      step: "01",
      icon: Package,
      title: "Explore Wedding Packages",
      description:
        "Review our three verified Vedic packages starting from ₹11,000, ₹31,000, and ₹51,000, tailored with transparent inclusions.",
    },
    {
      step: "02",
      icon: MapPin,
      title: `Select ${locationName} & Rituals`,
      description:
        "Identify your preferred ceremony milestones, dates, venue type, and any optional verified add-ons for your celebration.",
    },
    {
      step: "03",
      icon: MessageSquare,
      title: "Enquire via WhatsApp",
      description:
        "Submit your prefilled ceremony requirements directly to our senior concierge team via our verified WhatsApp channel.",
    },
    {
      step: "04",
      icon: PhoneCall,
      title: "Discuss Availability & Logistics",
      description:
        "Our team reviews senior Acharya calendars, venue suitability, and specific travel and samagri arrangements for your location.",
    },
    {
      step: "05",
      icon: CheckCircle2,
      title: "Receive Manual Confirmation",
      description:
        "Receive formal written confirmation from our management once Acharya availability, muhurat dates, and arrangements are approved.",
    },
    {
      step: "06",
      icon: Flame,
      title: "Coordinate Final Sacred Rituals",
      description:
        "Connect with your appointed Acharya for ritual orientation, custom family traditions, and tranquil day-of ceremony execution.",
    },
  ];

  return (
    <section className="py-14 sm:py-20 bg-shade-sand/40 border-t border-[#E2D5BE]/70">
      <div className="max-w-screen-xl mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark block mb-2">
            Honest &amp; Thoughtful Process
          </span>
          <h2 className="font-heading font-normal text-3xl sm:text-4xl text-charcoal">
            How We Coordinate Your Ceremony in <span className="font-serif italic text-vermilion">{locationName}</span>
          </h2>
          <p className="text-xs sm:text-sm text-charcoal/70 mt-3 font-body leading-relaxed">
            Every booking is reviewed and confirmed manually by our senior team to ensure authentic Acharya availability and flawless Shastric adherence.
          </p>
        </div>

        {/* 6-Step Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative rounded-2xl bg-warm-white border border-sand/80 p-6 sm:p-7 flex flex-col justify-between shadow-2xs hover:border-gold/60 hover:shadow-xs transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold-dark">
                      <Icon size={18} />
                    </div>
                    <span className="font-heading text-2xl font-light text-charcoal/30">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="font-heading font-medium text-lg text-charcoal mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-charcoal/70 font-body leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-sand/60 flex items-center justify-between text-[11px] text-charcoal/50">
                  <span>Stage {item.step}</span>
                  <span className="text-gold-darker font-medium">Verified Workflow</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

