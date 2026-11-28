import { ShieldCheckIcon, KalashIcon, DiyaIcon, DocumentIcon, LotusIcon, CheckCircleIcon } from "@/components/ui/icons";
import siteConfig from "@/content/site.json";

export function WhyFamiliesTrustUs() {
  const isGheeVerified = siteConfig.claimsVerification?.pureGheeVerified === true;
  const isZeroHiddenVerified = siteConfig.claimsVerification?.zeroHiddenDakshinaVerified === true;

  const covenants = [
    {
      numeral: "I",
      title: "Initiated Gurukul Scholars",
      subtitle: "Authentic Lineage & Oral Mastery",
      description:
        "Every pandit is formally educated in Vedic shastras (Rig, Yajur, or Smarta traditions), with verified background, resonant Sanskrit recitation, and patient bilingual commentary so every guest connects with the sacred meaning.",
      icon: ShieldCheckIcon,
    },
    {
      numeral: "II",
      title: "100% Pure Shastric Samagri",
      subtitle: "Unadulterated Ritual Sanctity",
      description: isGheeVerified
        ? "We source certified unadulterated Gir cow A2 ghee, sacred dried woods (mango, peepal), rare aromatic herbs, and purified havan essentials for flawless ceremonial sanctity."
        : "We source authentic dried woods (mango, peepal), sacred havan herbs, pure camphor, and verified ceremonial essentials for complete ritual sanctity.",
      icon: KalashIcon,
    },
    {
      numeral: "III",
      title: "Zero Hidden Dakshina Covenant",
      subtitle: isZeroHiddenVerified ? "100% Transparent Investment" : "Upfront Itemized Written Scope",
      description:
        "All ceremony dakshina, Acharya travel, samagri inclusions, and assistant honorariums are itemized upfront in your written agreement. Absolutely zero stressful last-minute demands at the mandap.",
      icon: DiyaIcon,
    },
    {
      numeral: "IV",
      title: "Ceremony Dossier & Family Guide",
      subtitle: "Exhaustive Pre-Wedding Blueprint",
      description:
        "Receive a custom printed and digital dossier 10 days prior, detailing every mantra, vow translation, family participation roles, and minute-by-minute muhurat schedule.",
      icon: DocumentIcon,
    },
  ];

  return (
    <section
      data-mood="terracotta"
      className="w-full bg-[#F4EDE0] border-y border-gold/25 py-16 sm:py-24 relative overflow-hidden"
    >
      {/* Subtle Mandala Ornament Watermark */}
      <div className="absolute -right-24 -bottom-24 w-[420px] h-[420px] opacity-15 pointer-events-none" aria-hidden="true">
        <img
          src="/images/ornaments/mandala.avif"
          alt=""
          className="w-full h-full object-contain mix-blend-multiply"
        />
      </div>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Open 2-Column Editorial Split (No Outer Box) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: The Sacred Charter & Authority Badge */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFDF8] border border-gold/45 text-gold-dark text-xs font-semibold tracking-wide">
              <LotusIcon size={14} className="text-gold-dark" />
              <span className="uppercase tracking-[0.16em]">Verified Shastric Integrity</span>
            </div>

            <h2 className="font-heading font-normal text-3xl sm:text-4xl lg:text-[44px] text-charcoal leading-[1.15]">
              Why Discerning Families{" "}
              <span className="italic text-vermilion font-normal block">
                Trust Our Concierge
              </span>
            </h2>

            <p className="text-ink-muted text-sm sm:text-base leading-relaxed font-body">
              A sacred wedding is not merely an event—it is the Seventh Sanskar of Sanatan life, invoking the blessings of ancestors, agni, and the divine. We protect the solemn sanctity of your vows with verified scholars, uncompromised materials, and radical financial transparency.
            </p>

            {/* Gold Seal Guarantee Callout */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#FFFDF8] border border-gold/45 shadow-xs flex items-center gap-5">
              <div className="w-14 h-14 rounded-full bg-[#FAF6EE] border-2 border-gold flex items-center justify-center text-gold-dark shrink-0">
                <ShieldCheckIcon size={28} />
              </div>
              <div>
                <h3 className="font-heading font-medium text-base text-charcoal">
                  The Vedic Mandap Sacred Promise
                </h3>
                <p className="text-xs text-ink-muted leading-relaxed font-body mt-0.5">
                  Strict Vedic protocol, zero awkward demands, and heartfelt guidance for every elder and guest.
                </p>
              </div>
            </div>

            {/* Direct orientation call note */}
            {siteConfig.claimsVerification?.orientationCallVerified && (
              <p className="text-xs text-gold-dark font-medium flex items-center gap-2 pt-1">
                <CheckCircleIcon size={14} className="text-gold-dark shrink-0" />
                <span>Complimentary video orientation call with your assigned Acharya before reservation.</span>
              </p>
            )}
          </div>

          {/* Right Column: 4 Borderless Shastric Covenants */}
          <div className="lg:col-span-7 divide-y divide-gold/25">
            {covenants.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="py-7 first:pt-0 last:pb-0 flex items-start gap-5 group transition-colors duration-200"
                >
                  {/* Numeral & Icon Marker */}
                  <div className="shrink-0 flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-[#FFFDF8] border border-gold/50 group-hover:border-gold group-hover:bg-gold/15 flex items-center justify-center text-gold-dark transition-all duration-300 shadow-2xs">
                      <Icon size={22} strokeWidth={1.5} />
                    </div>
                    <span className="font-heading text-xs font-semibold text-gold-dark mt-2 font-mono">
                      {item.numeral}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1.5">
                      <h3 className="font-heading font-medium text-xl text-charcoal group-hover:text-vermilion transition-colors">
                        {item.title}
                      </h3>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark self-start sm:self-auto">
                        {item.subtitle}
                      </span>
                    </div>
                    <p className="text-sm text-ink-muted font-body leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyFamiliesTrustUs;
