import { constructMetadata } from "@/lib/seo";
import Link from "next/link";
import {
  LotusDivider,
  DiyaDivider,
  DividerFlourish,
  PaisleyCorner,
  JaaliPattern,
  MarigoldTorana,
  ArchPanel,
  CornerFrame,
  CornerMandala,
  LotusMark,
  DiyaMark,
  DiamondMark,
  RosetteMark,
  FourPetalFlower,
  HangingPendant,
} from "@/components/ornaments";
import { Button } from "@/components/ui/Button";
import { TraditionalChip } from "@/components/ui/TraditionalChip";
import { Accordion } from "@/components/ui/Accordion";
import { Table } from "@/components/ui/Table";
import { HowItWorksTimeline } from "@/components/content/HowItWorksTimeline";
import {
  DiyaIcon,
  KalashIcon,
  MandapIcon,
  HavanKundIcon,
  MarigoldIcon,
  LotusIcon,
  ShieldCheckIcon,
  LocationPinIcon,
  CalendarIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";

export const metadata = constructMetadata({
  title: "Vedic Luxury Brand Styleguide & Design System",
  description: "Internal living styleguide mirroring the Brand Style Guide & Ornament Styleboard.",
  pathname: "/styleguide",
  noindex: true,
});

export default function StyleguidePage() {
  const sampleAccordion = [
    {
      id: "faq-1",
      title: "How are your Acharyas initiated and vetted?",
      content:
        "Every Acharya in our network has undergone formal Gurukul education in Vedic shastras, specializing in Shukla Yajur Veda, Rig Veda, or regional Smarta traditions with proven lineage.",
    },
    {
      id: "faq-2",
      title: "What is included in the sacred samagri kit?",
      content:
        "Our kits include hand-purified cow ghee, authentic navadhanya, dried mango and peepal wood, dharba grass, pure sandalwood paste, kumkum, and custom havan kund materials.",
    },
  ];

  const sampleVenues = [
    { venue: "Heritage Wada", type: "Heritage Courtyard", capacity: "250 guests", havan: "Permitted outdoors", curfew: "10:30 PM", verified: "Verified Tier A" },
    { venue: "Riverside Retreat", type: "Riverside Lawn", capacity: "400 guests", havan: "Permitted in mandap", curfew: "11:00 PM", verified: "Verified Tier A" },
    { venue: "Grand Palace Lawn", type: "Luxury Banquet", capacity: "600 guests", havan: "Please confirm with venue", curfew: "10:00 PM", verified: "Pending inspection" },
  ];

  return (
    <div className="min-h-screen bg-ivory text-charcoal pb-24 relative overflow-hidden bg-paper-grain">
      {/* 5. Marigold Torana at top */}
      <MarigoldTorana height={54} variant="light" />

      {/* Header Banner */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 border-b border-sand/70 bg-gradient-to-b from-sand/30 to-ivory">
        <div className="absolute top-0 left-0 opacity-25 pointer-events-none">
          <PaisleyCorner corner="top-left" size={200} useRealImage />
        </div>
        <div className="absolute top-0 right-0 opacity-25 pointer-events-none">
          <PaisleyCorner corner="top-right" size={200} useRealImage />
        </div>

        <div className="max-w-[1360px] mx-auto text-center relative z-10">
          <p className="eyebrow mb-2">Internal Dev Reference Spec</p>
          <h1 className="font-heading font-normal text-4xl sm:text-5xl lg:text-6xl text-charcoal mb-4">
            Vedic Brand Styleguide
          </h1>
          <p className="text-base sm:text-lg text-charcoal/70 max-w-2xl mx-auto leading-relaxed font-body">
            Exact design tokens, distinctive typography pairing (Gilda Display + Figtree + Tiro Devanagari),
            custom sacred line icons, and the 9 Vedic ornament groups.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#tokens" className="px-4 py-2 text-xs font-medium uppercase tracking-wider rounded-full bg-sand/50 border border-gold/40 hover:bg-gold/15 transition">Colors &amp; Tokens</a>
            <a href="#typography" className="px-4 py-2 text-xs font-medium uppercase tracking-wider rounded-full bg-sand/50 border border-gold/40 hover:bg-gold/15 transition">Typography Specimen</a>
            <a href="#ornaments" className="px-4 py-2 text-xs font-medium uppercase tracking-wider rounded-full bg-sand/50 border border-gold/40 hover:bg-gold/15 transition">9 Ornament Groups</a>
            <a href="#icons" className="px-4 py-2 text-xs font-medium uppercase tracking-wider rounded-full bg-sand/50 border border-gold/40 hover:bg-gold/15 transition">Sacred Icon Set</a>
            <a href="#components" className="px-4 py-2 text-xs font-medium uppercase tracking-wider rounded-full bg-sand/50 border border-gold/40 hover:bg-gold/15 transition">UI Components</a>
          </div>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24">

        {/* ──────────────────────────────────────────────
            1. TOKENS & COLOR PALETTE
        ────────────────────────────────────────────── */}
        <section id="tokens" className="scroll-mt-24">
          <div className="mb-8">
            <p className="eyebrow">Exact Style Guide Palette</p>
            <h2 className="font-heading font-normal text-3xl text-charcoal">Design Tokens</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
            <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#EFE7D8] shadow-2xs">
              <div className="h-16 rounded-xl bg-[#FAF6EE] border border-gold/40 mb-3" />
              <p className="text-xs font-semibold text-charcoal">Ivory</p>
              <p className="text-[11px] font-mono text-charcoal/60">#FAF6EE</p>
              <span className="text-[10px] text-charcoal/50 block mt-1">Page background</span>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#EFE7D8] shadow-2xs">
              <div className="h-16 rounded-xl bg-[#FFFDF8] border border-sand mb-3" />
              <p className="text-xs font-semibold text-charcoal">Card</p>
              <p className="text-[11px] font-mono text-charcoal/60">#FFFDF8</p>
              <span className="text-[10px] text-charcoal/50 block mt-1">Card surface</span>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#EFE7D8] shadow-2xs">
              <div className="h-16 rounded-xl bg-[#EFE7D8] border border-sand mb-3" />
              <p className="text-xs font-semibold text-charcoal">Sand</p>
              <p className="text-[11px] font-mono text-charcoal/60">#EFE7D8</p>
              <span className="text-[10px] text-charcoal/50 block mt-1">Alternate section</span>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#EFE7D8] shadow-2xs">
              <div className="h-16 rounded-xl bg-[#B08D4F] mb-3 shadow-inner" />
              <p className="text-xs font-semibold text-charcoal">Gold</p>
              <p className="text-[11px] font-mono text-charcoal/60">#B08D4F</p>
              <span className="text-[10px] text-charcoal/50 block mt-1">Accents &amp; icons</span>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#EFE7D8] shadow-2xs">
              <div className="h-16 rounded-xl bg-[#B4322B] mb-3 shadow-inner" />
              <p className="text-xs font-semibold text-charcoal">Vermilion</p>
              <p className="text-[11px] font-mono text-charcoal/60">#B4322B</p>
              <span className="text-[10px] text-charcoal/50 block mt-1">Primary buttons</span>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#EFE7D8] shadow-2xs">
              <div className="h-16 rounded-xl bg-[#1F1D1A] mb-3 shadow-inner" />
              <p className="text-xs font-semibold text-charcoal">Ink</p>
              <p className="text-[11px] font-mono text-charcoal/60">#1F1D1A</p>
              <span className="text-[10px] text-charcoal/50 block mt-1">Primary text</span>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#EFE7D8] shadow-2xs">
              <div className="h-16 rounded-xl bg-[#1FA463] mb-3 shadow-inner" />
              <p className="text-xs font-semibold text-charcoal">WhatsApp</p>
              <p className="text-[11px] font-mono text-charcoal/60">#1FA463</p>
              <span className="text-[10px] text-charcoal/50 block mt-1">Concierge action</span>
            </div>
          </div>
        </section>

        {/* ──────────────────────────────────────────────
            2. TYPOGRAPHY SPECIMEN
        ────────────────────────────────────────────── */}
        <section id="typography" className="scroll-mt-24 p-8 sm:p-12 rounded-3xl bg-[#FFFDF8] border border-sand">
          <div className="mb-8">
            <p className="eyebrow">Distinctive Pairing Specimen</p>
            <h2 className="font-heading font-normal text-3xl sm:text-4xl text-charcoal">
              Gilda Display + Figtree + Tiro Devanagari
            </h2>
            <p className="text-sm text-charcoal/60 mt-2">
              Tested on real ceremonial copy, Sanskrit mantras, and tabular investment numerals.
            </p>
          </div>

          <div className="space-y-8 divide-y divide-sand/60">
            <div className="pt-4">
              <span className="text-[10px] uppercase font-mono text-gold block mb-2">Display H1 (64px clamp)</span>
              <h1 className="font-heading font-normal text-4xl sm:text-5xl lg:text-6xl text-charcoal leading-[1.12]">
                Make Your Wedding <span className="italic text-vermilion">More Meaningful</span>
              </h1>
            </div>

            <div className="pt-6">
              <span className="text-[10px] uppercase font-mono text-gold block mb-2">Display H2 (40px clamp)</span>
              <h2 className="font-heading font-normal text-2xl sm:text-3xl lg:text-4xl text-charcoal">
                Authentic Vedic Vivah Sanskar with <span className="italic text-gold">Initiated Acharyas</span>
              </h2>
            </div>

            <div className="pt-6">
              <span className="text-[10px] uppercase font-mono text-gold block mb-2">Body Large &amp; Medium (Figtree 18px &amp; 16px)</span>
              <p className="text-lg text-charcoal/85 leading-relaxed font-body max-w-3xl mb-3">
                Vedic Mandap brings traditional Gurukul scholars to curate serene, shastric vivah ceremonies. Every ritual is conducted with sacred ghee, pure samagri, and patient bilingual explanations for family members.
              </p>
              <p className="text-base text-charcoal/70 leading-relaxed font-body max-w-3xl">
                Small text is strictly maintained at 14px or 13px fineprint. Headings use balanced text-wrap, while tabular numerals ensure clean pricing comparison: ₹51,000 vs ₹1,01,000.
              </p>
            </div>

            <div className="pt-6">
              <span className="text-[10px] uppercase font-mono text-gold block mb-2">Devanagari Companion (Tiro Devanagari)</span>
              <p className="text-xl sm:text-2xl text-charcoal font-devanagari leading-relaxed">
                ॐ समञ्जन्तु विश्वे देवाः समापो हृदयानि नौ। सं मात match-less ऋतं वदन्ती॥
              </p>
              <p className="text-xs text-charcoal/60 mt-1">Rig Veda Vivah Sukta invocation</p>
            </div>
          </div>
        </section>

        {/* ──────────────────────────────────────────────
            3. SACRED ICON LIBRARY (~1.5px stroke)
        ────────────────────────────────────────────── */}
        <section id="icons" className="scroll-mt-24">
          <div className="mb-8">
            <p className="eyebrow">Brand Style Guide</p>
            <h2 className="font-heading font-normal text-3xl text-charcoal">Custom Sacred Line Icons</h2>
            <p className="text-xs sm:text-sm text-charcoal/60 mt-1">Crafted with thin ~1.5px antique gold strokes. Zero generic icon packs.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-6">
            <div className="p-6 rounded-2xl bg-[#FFFDF8] border border-sand text-center flex flex-col items-center">
              <DiyaIcon size={32} className="text-gold mb-3" />
              <span className="text-xs font-semibold text-charcoal">Diya</span>
              <span className="text-[10px] text-charcoal/50">Sacred fire &amp; light</span>
            </div>
            <div className="p-6 rounded-2xl bg-[#FFFDF8] border border-sand text-center flex flex-col items-center">
              <KalashIcon size={32} className="text-gold mb-3" />
              <span className="text-xs font-semibold text-charcoal">Kalash</span>
              <span className="text-[10px] text-charcoal/50">Purity &amp; abundance</span>
            </div>
            <div className="p-6 rounded-2xl bg-[#FFFDF8] border border-sand text-center flex flex-col items-center">
              <MandapIcon size={32} className="text-gold mb-3" />
              <span className="text-xs font-semibold text-charcoal">Mandap</span>
              <span className="text-[10px] text-charcoal/50">Consecrated altar</span>
            </div>
            <div className="p-6 rounded-2xl bg-[#FFFDF8] border border-sand text-center flex flex-col items-center">
              <HavanKundIcon size={32} className="text-gold mb-3" />
              <span className="text-xs font-semibold text-charcoal">Havan Kund</span>
              <span className="text-[10px] text-charcoal/50">Agni homa rituals</span>
            </div>
            <div className="p-6 rounded-2xl bg-[#FFFDF8] border border-sand text-center flex flex-col items-center">
              <MarigoldIcon size={32} className="text-gold mb-3" />
              <span className="text-xs font-semibold text-charcoal">Marigold</span>
              <span className="text-[10px] text-charcoal/50">Festive auspiciousness</span>
            </div>
            <div className="p-6 rounded-2xl bg-[#FFFDF8] border border-sand text-center flex flex-col items-center">
              <LotusIcon size={32} className="text-gold mb-3" />
              <span className="text-xs font-semibold text-charcoal">Lotus</span>
              <span className="text-[10px] text-charcoal/50">Divine grace</span>
            </div>
            <div className="p-6 rounded-2xl bg-[#FFFDF8] border border-sand text-center flex flex-col items-center">
              <ShieldCheckIcon size={32} className="text-gold mb-3" />
              <span className="text-xs font-semibold text-charcoal">Shield Check</span>
              <span className="text-[10px] text-charcoal/50">Vetted Acharya lineage</span>
            </div>
            <div className="p-6 rounded-2xl bg-[#FFFDF8] border border-sand text-center flex flex-col items-center">
              <LocationPinIcon size={32} className="text-gold mb-3" />
              <span className="text-xs font-semibold text-charcoal">Location Pin</span>
              <span className="text-[10px] text-charcoal/50">All-India presence</span>
            </div>
            <div className="p-6 rounded-2xl bg-[#FFFDF8] border border-sand text-center flex flex-col items-center">
              <CalendarIcon size={32} className="text-gold mb-3" />
              <span className="text-xs font-semibold text-charcoal">Calendar</span>
              <span className="text-[10px] text-charcoal/50">Auspicious muhurats</span>
            </div>
            <div className="p-6 rounded-2xl bg-[#FFFDF8] border border-sand text-center flex flex-col items-center">
              <WhatsAppIcon size={32} className="text-[#1FA463] mb-3" />
              <span className="text-xs font-semibold text-charcoal">WhatsApp</span>
              <span className="text-[10px] text-charcoal/50">Direct concierge</span>
            </div>
          </div>
        </section>

        {/* ──────────────────────────────────────────────
            4. 9 VEDIC ORNAMENT GROUPS
        ────────────────────────────────────────────── */}
        <section id="ornaments" className="scroll-mt-24">
          <div className="mb-8">
            <p className="eyebrow">Ornament Styleboard Mirror</p>
            <h2 className="font-heading font-normal text-3xl text-charcoal">9 Numbered Ornament Groups</h2>
          </div>

          <div className="space-y-12">
            {/* Group 1 & 5: Marigold Torana & Paisley */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#FAF6EE] border border-sand relative overflow-hidden">
              <h3 className="font-heading text-xl text-charcoal mb-2">Group 1 &amp; 5: Marigold Torana &amp; Paisley Corner</h3>
              <p className="text-xs text-charcoal/60 mb-6">Photographic floral garland with jasmine strands + line-art Kalka paisley corners.</p>
              <div className="relative h-44 bg-[#FFFDF8] rounded-2xl border border-sand overflow-hidden flex items-center justify-center">
                <div className="absolute top-0 left-0 w-full">
                  <MarigoldTorana height={48} variant="light" />
                </div>
                <div className="absolute top-0 right-0 opacity-40">
                  <PaisleyCorner corner="top-right" size={140} useRealImage />
                </div>
                <span className="text-xs text-charcoal/50 z-10 font-medium">Hero &amp; Final CTA Banner Decor</span>
              </div>
            </div>

            {/* Group 2 & 3: Jaali Lattice & Lotus Lattice */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-3xl bg-[#1A1714] text-[#FAF6EE] border border-[#3A2E22] bg-jaali">
                <h3 className="font-heading text-lg text-gold-light mb-1">Group 2: Dark Jaali Lattice</h3>
                <p className="text-xs text-[#FAF6EE]/70 mb-6">Fine gold quatrefoil/ogee lattice lines on charcoal (Footer &amp; CTA band).</p>
                <div className="h-28 rounded-xl border border-gold/40 flex items-center justify-center bg-jaali">
                  <span className="text-xs text-gold/80 font-mono">bg-jaali / 48px tile</span>
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-[#EFE7D8] text-charcoal border border-gold/30 bg-lotus-lattice">
                <h3 className="font-heading text-lg text-charcoal mb-1">Group 3: Sand Lotus Lattice</h3>
                <p className="text-xs text-charcoal/70 mb-6">Subtle 80px lotus-in-lattice repeat at 8% opacity (Alternate sections).</p>
                <div className="h-28 rounded-xl border border-gold/30 flex items-center justify-center bg-lotus-lattice bg-[#EFE7D8]">
                  <span className="text-xs text-[#8C6527] font-mono">bg-lotus-lattice / 80px tile</span>
                </div>
              </div>
            </div>

            {/* Group 4: Dividers */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFDF8] border border-sand">
              <h3 className="font-heading text-xl text-charcoal mb-1">Group 4: Divider Ornaments (3 Variants)</h3>
              <p className="text-xs text-charcoal/60 mb-6">Under section headings and major section breaks (maximum one per break).</p>
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] uppercase font-mono text-gold-dark block mb-1">4(a) LotusDivider (line, diamond, lotus)</span>
                  <LotusDivider />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono text-gold-dark block mb-1">4(b) DividerFlourish (flourish scrolls with lotus)</span>
                  <DividerFlourish />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono text-gold-dark block mb-1">4(c) DiyaDivider (diyas flanking lotus with dotted line)</span>
                  <DiyaDivider />
                </div>
              </div>
            </div>

            {/* Group 6 & 8: Corner Frames & ArchPanel */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 sm:p-8 rounded-3xl bg-[#FAF6EE] border border-sand">
                <h3 className="font-heading text-lg text-charcoal mb-2">Group 6: CornerFrame &amp; CornerMandala</h3>
                <p className="text-xs text-charcoal/60 mb-6">Floral finial L-brackets and large mandala corners.</p>
                <div className="h-40 rounded-2xl bg-[#FFFDF8] border border-sand relative p-4 flex items-center justify-center">
                  <div className="absolute top-2 left-2"><CornerFrame corner="top-left" size={28} /></div>
                  <div className="absolute top-2 right-2"><CornerFrame corner="top-right" size={28} /></div>
                  <div className="absolute bottom-2 left-2"><CornerFrame corner="bottom-left" size={28} /></div>
                  <div className="absolute bottom-2 right-2"><CornerFrame corner="bottom-right" size={28} /></div>
                  <span className="text-xs text-charcoal/60">Card &amp; Photo Frame Accents</span>
                </div>
              </div>

              <div className="p-6 sm:p-8 rounded-3xl bg-[#FAF6EE] border border-sand">
                <h3 className="font-heading text-lg text-charcoal mb-2">Group 8: ArchPanel Temple Arch Mask</h3>
                <p className="text-xs text-charcoal/60 mb-6">Cusped temple-arch with offset gold keyline.</p>
                <div className="flex justify-center">
                  <div className="w-32 h-40">
                    <ArchPanel withWatermark withKeyline>
                      <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center">
                        <LotusMark size={28} className="text-gold mb-1" />
                        <span className="text-[10px] font-heading text-charcoal">Arch Frame</span>
                      </div>
                    </ArchPanel>
                  </div>
                </div>
              </div>
            </div>

            {/* Group 7 & 9: Marks & Border Rules */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFDF8] border border-sand">
              <h3 className="font-heading text-xl text-charcoal mb-1">Group 7 &amp; 9: Decorative Marks &amp; Border Rules</h3>
              <p className="text-xs text-charcoal/60 mb-6">Pendants, rosettes, diamonds, and repeating lotus border strips.</p>
              <div className="grid grid-cols-2 sm:grid-cols-6 gap-4 text-center items-center mb-8">
                <div className="p-3 rounded-xl bg-sand/30"><LotusMark size={24} className="text-gold mx-auto" /><span className="text-[10px] block mt-1">LotusMark</span></div>
                <div className="p-3 rounded-xl bg-sand/30"><DiyaMark size={24} className="text-gold mx-auto" /><span className="text-[10px] block mt-1">DiyaMark</span></div>
                <div className="p-3 rounded-xl bg-sand/30"><DiamondMark size={16} className="text-gold mx-auto" /><span className="text-[10px] block mt-1">DiamondMark</span></div>
                <div className="p-3 rounded-xl bg-sand/30"><RosetteMark size={20} className="text-gold mx-auto" /><span className="text-[10px] block mt-1">RosetteMark</span></div>
                <div className="p-3 rounded-xl bg-sand/30"><FourPetalFlower size={20} className="text-gold mx-auto" /><span className="text-[10px] block mt-1">FourPetal</span></div>
                <div className="p-3 rounded-xl bg-sand/30"><HangingPendant size={24} className="text-gold mx-auto" /><span className="text-[10px] block mt-1">Pendant</span></div>
              </div>

              <div>
                <span className="text-[10px] uppercase font-mono text-gold-dark block mb-2">Repeating Lotus Border Strip (.border-lotus-repeat)</span>
                <div className="w-full border-lotus-repeat border-y border-gold/30" />
              </div>
            </div>
          </div>
        </section>

        {/* ──────────────────────────────────────────────
            5. UI COMPONENTS SHOWCASE
        ────────────────────────────────────────────── */}
        <section id="components" className="scroll-mt-24 space-y-12">
          <div className="mb-8">
            <p className="eyebrow">Interactive Elements</p>
            <h2 className="font-heading font-normal text-3xl text-charcoal">UI Components</h2>
          </div>

          {/* Buttons & Chips */}
          <div className="p-8 rounded-3xl bg-[#FFFDF8] border border-sand space-y-6">
            <h3 className="font-heading text-xl text-charcoal">Buttons &amp; Chips</h3>
            <div className="flex flex-wrap gap-4 items-center">
              <Button variant="primary">Plan My Ceremony</Button>
              <Button variant="secondary">Learn More</Button>
              <Button variant="whatsapp">Chat on WhatsApp</Button>
            </div>
            <div className="flex flex-wrap gap-2.5 items-center pt-2">
              <TraditionalChip label="Wedding Ceremony" variant="service" />
              <TraditionalChip label="Vedic Tradition" variant="service" />
              <TraditionalChip label="Pune" variant="city" />
              <TraditionalChip label="Sanskrit & Marathi" variant="language" />
              <TraditionalChip label="Selected State" selected />
            </div>
          </div>

          {/* Timeline */}
          <div className="p-8 sm:p-12 rounded-3xl bg-[#FAF6EE] border border-sand">
            <h3 className="font-heading text-xl text-charcoal text-center mb-8">4-Step Planning Timeline</h3>
            <HowItWorksTimeline />
          </div>

          {/* Accordion */}
          <div className="p-8 rounded-3xl bg-[#FFFDF8] border border-sand">
            <h3 className="font-heading text-xl text-charcoal mb-4">Accordion (Sand-tinted Answer Panel)</h3>
            <Accordion items={sampleAccordion} />
          </div>

          {/* Table */}
          <div className="p-8 rounded-3xl bg-[#FAF6EE] border border-sand">
            <h3 className="font-heading text-xl text-charcoal mb-4">Venue Comparison Table</h3>
            <Table
              columns={[
                { key: "venue", header: "Venue" },
                { key: "type", header: "Type" },
                { key: "capacity", header: "Capacity" },
                { key: "havan", header: "Havan Allowed" },
                { key: "curfew", header: "Sound Cut-off" },
                { key: "verified", header: "Verified Status" },
              ]}
              data={sampleVenues}
            />
          </div>
        </section>

      </div>
    </div>
  );
}
