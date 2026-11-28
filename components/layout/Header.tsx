"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { m } from "motion/react";
import siteConfig from "@/content/site.json";
import MobileMenu from "./MobileMenu";
import PlanCeremonyButton from "./PlanCeremonyButton";
import { buildWhatsAppLink, trackWhatsAppClick } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/icons";

/** Brand lotus mark from /images/hero/lotus_converted.avif */
function LotusLogo() {
  return (
    <Image
      src="/images/hero/lotus_converted.avif"
      alt=""
      width={44}
      height={32}
      aria-hidden="true"
      className="h-8 w-auto object-contain shrink-0"
      priority
    />
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleWhatsApp = () => {
    const link = buildWhatsAppLink({ pageContext: "Generic" });
    trackWhatsAppClick(window.location.pathname, "header_wa_icon");
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${scrolled
          ? "bg-[#FAF6EE]/92 backdrop-blur-md backdrop-saturate-150 border-b border-[#B08D4F]/35 shadow-[0_4px_24px_rgba(31,29,26,0.06)]"
          : "bg-[#FAF6EE]/80 backdrop-blur-sm border-b border-[#EFE7D8]/90 shadow-none"
        }`}
    >
      <div
        className={`max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 transition-all duration-300 ${scrolled ? "h-[64px]" : "h-[74px]"
          }`}
      >
        {/* Brand Logo & Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-3 shrink-0 group focus:outline-none"
          aria-label={`${siteConfig.brandName} — Vedic Wedding Concierge`}
        >
          <div className="transition-transform duration-300 group-hover:scale-105">
            <LotusLogo />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-heading font-normal text-2xl tracking-wide text-charcoal group-hover:text-gold transition-colors">
              {siteConfig.brandName}
            </span>
            <span className="text-[9px] uppercase tracking-[0.24em] text-[#8C6527] font-medium mt-0.5">
              Vedic Wedding Concierge
            </span>
          </div>
        </Link>

        {/* Desktop Nav with Animated Sliding Gold Pill */}
        <nav
          className="hidden md:flex items-center gap-1 xl:gap-2"
          aria-label="Main navigation"
          onMouseLeave={() => setHoveredNav(null)}
        >
          {siteConfig.nav.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            const isHovered = hoveredNav === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHoveredNav(item.href)}
                className={`relative px-3 py-1.5 text-xs xl:text-sm font-medium transition-colors ${isActive ? "text-charcoal font-semibold" : "text-charcoal/75 hover:text-charcoal"
                  }`}
              >
                {/* Sliding Gold Pill on hover */}
                {isHovered && (
                  <m.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-gold/12 rounded-full -z-10 border border-gold/25"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span>{item.label}</span>
                {/* Refined gold active line indicator */}
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-gold rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          {/* Plan My Ceremony Primary Button */}
          <PlanCeremonyButton />

          {/* Outlined Pill WhatsApp button with "Chat" label & icon wobble */}
          <button
            onClick={handleWhatsApp}
            aria-label="Chat with Vedic Wedding Concierge on WhatsApp"
            className="group inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-full border border-[#1FA463]/50 bg-[#FFFDF8] hover:bg-[#1FA463]/10 text-charcoal text-xs font-medium transition-all duration-200 cursor-pointer shadow-2xs hover:border-[#1FA463]"
          >
            <WhatsAppIcon size={16} className="text-[#1FA463] transition-transform duration-200 group-hover:rotate-12 group-hover:scale-110" />
            <span className="hidden lg:inline tracking-wide font-heading">Chat</span>
          </button>
        </div>

        {/* Mobile / Tablet menu toggle */}
        <div className="md:hidden">
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
