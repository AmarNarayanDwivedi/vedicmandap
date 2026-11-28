import React from "react";
import Image from "next/image";
import Link from "next/link";
import { WhatsAppIcon, LotusIcon, DiyaIcon } from "@/components/ui/icons";
import { ShieldCheck, Award, BookOpen, Clock } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import type { Acharya } from "@/content/schemas/acharya";

interface SingleLeadPanditCardProps {
  locationName: string;
  whatsappNumber: string;
  acharya?: Acharya;
  sectionSubtitle?: string;
  consultMessage?: string;
}

export function SingleLeadPanditCard({
  locationName,
  whatsappNumber,
  acharya,
  sectionSubtitle,
  consultMessage,
}: SingleLeadPanditCardProps) {
  const name = acharya?.name || "Acharya Aditya Narayan Dwivedi";
  const title = acharya?.title || "Senior Head Vedic Acharya · 12+ Years Experience";
  const imageSrc = "/images/acharyas/frontphoto.webp";
  const imageAlt =
    acharya?.photo?.alt || `Acharya Aditya Narayan Dwivedi conducting Vedic wedding ceremony in ${locationName}`;
  const languages = acharya?.languages?.join(" · ") || "Sanskrit · Hindi · English · Marathi";
  const bio =
    acharya?.bio ||
    `With 12+ years of experience and 500+ sacred weddings served across India, ${name} leads a trusted team of initiated Acharyas serving ${locationName} and beyond. Renowned for patient bilingual explanations, transparent guidance, and pristine Sanskrit recitation, ${name} and his team ensure complete spiritual peace for every family.`;

  const consultUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    consultMessage ||
    `Namaste ${name}, I would like to consult with you regarding our wedding pooja and shubh muhurat in ${locationName}.`
  )}`;

  return (
    <section className="rounded-3xl border border-[#DFD2BC] bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
      <div className="w-full">
        <Reveal>
          <div className="max-w-2xl text-left mb-6 sm:mb-7">
            <div className="flex items-center gap-2 mb-2">
              <LotusIcon size={18} className="text-[#B45309]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A5B13]">
                Vedic Acharya Leadership
              </span>
            </div>
            <h2 className="font-heading font-normal text-2xl sm:text-3xl text-[#1F1D1A] tracking-tight">
              Our Senior Vedic Acharya in {locationName}
            </h2>
            <p className="text-xs sm:text-sm text-[#3F3A34] mt-1.5 font-body">
              {sectionSubtitle || "Entrust your sacred marriage vows to an initiated Vedic scholar with decades of Shastric experience."}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="w-full rounded-3xl bg-[#FAF6EE] border border-[#DFD2BC] p-6 sm:p-8 lg:p-9 shadow-2xs relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#B08D4F]/60 via-[#B4322B]/50 to-[#B08D4F]/60" />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
              {/* Pandit Photo */}
              <div className="md:col-span-4 flex justify-center">
                <div className="relative w-44 h-52 sm:w-48 sm:h-56 rounded-2xl overflow-hidden border-2 border-gold/50 ring-1 ring-gold/30 ring-offset-4 ring-offset-[#FAF6EE] shadow-md group">
                  <Image
                    src={imageSrc}
                    alt={imageAlt}
                    fill
                    className="object-cover object-top group-hover:scale-103 transition-transform duration-700"
                    sizes="(max-width: 768px) 180px, 220px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  <div className="absolute bottom-2 left-2 right-2 text-center">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-xs text-[10px] text-white font-medium">
                      <ShieldCheck className="w-3 h-3 text-emerald-400" />
                      <span>Gurukul Certified</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Pandit Bio & Credentials */}
              <div className="md:col-span-8 space-y-4 text-left">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#9A5B13] font-bold block mb-0.5">
                    {title}
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl text-[#1F1D1A] font-medium">
                    {name}
                  </h3>
                  <p className="text-xs text-[#4A433B] font-medium font-body">
                    Serving {locationName} &amp; Surrounding Regions · Gurukul Parampareena
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-[#2B2723] leading-relaxed font-body">
                  {bio}
                </p>

                {/* Highlights Pills */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#1F1D1A] pt-1">
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#FFFDF8] border border-[#E8DFD3]">
                    <Award className="w-4 h-4 text-gold shrink-0" />
                    <span className="font-medium">
                      {acharya?.traditions?.slice(0, 2).join(" & ") || "Vedic Vivah"} Specialist
                    </span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#FFFDF8] border border-[#E8DFD3]">
                    <Clock className="w-4 h-4 text-gold shrink-0" />
                    <span className="font-medium">Strict Muhurat Punctuality</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#FFFDF8] border border-[#E8DFD3]">
                    <BookOpen className="w-4 h-4 text-gold shrink-0" />
                    <span className="font-medium">Vedokta Shastric Vidhi</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#FFFDF8] border border-[#E8DFD3]">
                    <DiyaIcon size={16} className="text-gold shrink-0" />
                    <span className="font-medium">{languages}</span>
                  </div>
                </div>

                {/* CTA */}
                <div className="pt-2">
                  <Link
                    href={consultUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#1FA463] hover:bg-[#198852] text-white text-xs sm:text-sm font-medium transition-all hover:-translate-y-0.5 shadow-xs hover:shadow-md cursor-pointer"
                  >
                    <WhatsAppIcon size={16} />
                    <span>Consult {name} on WhatsApp</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
