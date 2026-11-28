import Link from "next/link";
import Image from "next/image";
import type { SiteConfig } from "@/content/schemas";
import siteConfigJson from "@/content/site.json";
import { LotusDivider } from "@/components/ornaments/LotusDivider";
import { WhatsAppIcon } from "@/components/ui/icons";

const siteConfig = siteConfigJson as unknown as SiteConfig;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto relative overflow-hidden">
      {/* Upper side of lotus border — transparent transition */}
      <div className="bg-transparent pt-8 sm:pt-10 pb-5 sm:pb-6">
        <div className="max-w-[1360px] mx-auto px-4 md:px-6">
          <LotusDivider opacity={0.7} />
        </div>
      </div>

      {/* Main Dark Jaali Footer with smooth top gold hairline */}
      <div className="bg-jaali text-[#FAF6EE] border-t border-[#B08D4F]/35">
        {/* Top 12px Repeating Lotus Border Strip */}
        <div className="w-full border-lotus-repeat border-b border-[#3A2E22]/60 opacity-80" aria-hidden="true" />

        <div className="max-w-[1360px] mx-auto px-4 md:px-6 pt-10 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pt-4">

            {/* 1. Brand Column */}
            <div className="lg:col-span-1 space-y-4">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <Image
                  src="/images/hero/lotus_converted.avif"
                  alt=""
                  width={44}
                  height={32}
                  aria-hidden="true"
                  className="h-8 w-auto object-contain shrink-0"
                />
                <div className="flex flex-col leading-none">
                  <span className="font-heading font-normal text-2xl text-[#FAF6EE] tracking-wide">
                    {siteConfig.brandName}
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.24em] text-gold-light font-medium mt-0.5">
                    Vedic Wedding Concierge
                  </span>
                </div>
              </Link>

              <p className="text-[13px] text-[#FAF6EE]/75 leading-relaxed pr-2">
                Authentic Vedic vivah ceremonies conducted by initiated Acharyas across India.
              </p>

              <div className="pt-2">
                <span className="text-[11px] uppercase tracking-widest text-gold-light/90 font-medium block mb-1">
                  Headquarters
                </span>
                <p className="text-[13px] text-[#FAF6EE]/75">{siteConfig.baseCity}</p>
              </div>
            </div>

            {/* 2. Column: Weddings */}
            <div>
              <h3 className="text-[13px] uppercase tracking-[0.18em] text-[#D4A96A] font-semibold mb-4">
                Weddings
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/weddings/wedding-ceremony" className="text-[15px] text-[#FAF6EE]/85 hover:text-gold transition-colors hover-underline-gold inline-block">
                    Vedic Wedding Ceremony
                  </Link>
                </li>
                <li>
                  <Link href="/weddings/engagement-ceremony" className="text-[15px] text-[#FAF6EE]/85 hover:text-gold transition-colors hover-underline-gold inline-block">
                    Engagement &amp; Sagai
                  </Link>
                </li>
                <li>
                  <Link href="/weddings/pre-wedding-poojas" className="text-[15px] text-[#FAF6EE]/85 hover:text-gold transition-colors hover-underline-gold inline-block">
                    Pre-Wedding Poojas
                  </Link>
                </li>
                <li>
                  <Link href="/weddings/muhurat-and-kundali-matching" className="text-[15px] text-[#FAF6EE]/85 hover:text-gold transition-colors hover-underline-gold inline-block">
                    Muhurat &amp; Kundali Match
                  </Link>
                </li>
                <li>
                  <Link href="/weddings/post-wedding-ceremonies" className="text-[15px] text-[#FAF6EE]/85 hover:text-gold transition-colors hover-underline-gold inline-block">
                    Post-Wedding Rites
                  </Link>
                </li>
              </ul>
            </div>

            {/* 3. Column: Explore */}
            <div>
              <h3 className="text-[13px] uppercase tracking-[0.18em] text-[#D4A96A] font-semibold mb-4">
                Explore
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/acharyas" className="text-[15px] text-[#FAF6EE]/85 hover:text-gold transition-colors hover-underline-gold inline-block">
                    Our Vedic Acharyas
                  </Link>
                </li>
                <li>
                  <Link href="/traditions" className="text-[15px] text-[#FAF6EE]/85 hover:text-gold transition-colors hover-underline-gold inline-block">
                    Regional Traditions
                  </Link>
                </li>
                <li>
                  <Link href="/packages" className="text-[15px] text-[#FAF6EE]/85 hover:text-gold transition-colors hover-underline-gold inline-block">
                    Curated Packages
                  </Link>
                </li>
                <li>
                  <Link href="/nri" className="text-[15px] text-[#FAF6EE]/85 hover:text-gold transition-colors hover-underline-gold inline-block">
                    NRI Family Guidance
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="text-[15px] text-[#FAF6EE]/85 hover:text-gold transition-colors hover-underline-gold inline-block">
                    Frequently Asked Questions
                  </Link>
                </li>
              </ul>
            </div>

            {/* 4. Column: Top 8 Cities */}
            <div>
              <h3 className="text-[13px] uppercase tracking-[0.18em] text-[#D4A96A] font-semibold mb-4">
                Cities We Serve
              </h3>
              <div className="grid grid-cols-2 gap-x-2 gap-y-2.5">
                <Link href="/destinations/pune" className="text-[15px] text-[#FAF6EE]/85 hover:text-gold transition-colors hover-underline-gold inline-block">
                  Pune
                </Link>
                <Link href="/destinations/mumbai" className="text-[15px] text-[#FAF6EE]/85 hover:text-gold transition-colors hover-underline-gold inline-block">
                  Mumbai
                </Link>
                <Link href="/destinations/goa" className="text-[15px] text-[#FAF6EE]/85 hover:text-gold transition-colors hover-underline-gold inline-block">
                  Goa
                </Link>
                <Link href="/destinations/udaipur" className="text-[15px] text-[#FAF6EE]/85 hover:text-gold transition-colors hover-underline-gold inline-block">
                  Udaipur
                </Link>
                <Link href="/destinations/jaipur" className="text-[15px] text-[#FAF6EE]/85 hover:text-gold transition-colors hover-underline-gold inline-block">
                  Jaipur
                </Link>
                <Link href="/destinations/varanasi" className="text-[15px] text-[#FAF6EE]/85 hover:text-gold transition-colors hover-underline-gold inline-block">
                  Varanasi
                </Link>
                <Link href="/destinations/bengaluru" className="text-[15px] text-[#FAF6EE]/85 hover:text-gold transition-colors hover-underline-gold inline-block">
                  Bengaluru
                </Link>
                <Link href="/destinations/delhi" className="text-[15px] text-[#FAF6EE]/85 hover:text-gold transition-colors hover-underline-gold inline-block">
                  Delhi NCR
                </Link>
              </div>
              <Link href="/destinations" className="text-[13px] text-gold-light hover:text-[#FAF6EE] mt-3 inline-block font-medium">
                View All 34 Cities →
              </Link>
            </div>

            {/* 5. Column: Contact & Direct WhatsApp */}
            <div>
              <h3 className="text-[13px] uppercase tracking-[0.18em] text-[#D4A96A] font-semibold mb-4">
                Direct Contact
              </h3>
              <p className="text-[13px] text-[#FAF6EE]/75 leading-relaxed mb-4">
                Speak directly with our senior Acharya concierge team for muhurat availability.
              </p>
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Namaste, I would like to plan a Vedic ceremony.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#146C43] hover:bg-[#115937] text-white text-xs font-medium shadow-sm transition-all duration-150"
              >
                <WhatsAppIcon size={16} />
                <span>WhatsApp Concierge</span>
              </a>
            </div>

          </div>

          {/* Bottom Bar: Copyright & Legal */}
          <div className="border-t border-[#3A2E22] mt-12 pt-7 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#FAF6EE]/70">
            <p>&copy; {year} {siteConfig.brandName}. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/privacy" className="hover:text-[#FAF6EE] transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-[#FAF6EE] transition-colors">Terms of Service</Link>
              <Link href="/contact" className="hover:text-[#FAF6EE] transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
