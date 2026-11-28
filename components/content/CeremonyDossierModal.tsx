"use client";

import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { m, AnimatePresence } from "motion/react";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { DocumentIcon, ShieldCheckIcon, CheckCircleIcon } from "@/components/ui/icons";
import { motionTokens } from "@/lib/motion/tokens";

interface CeremonyDossierModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CeremonyDossierModal({ isOpen, onClose }: CeremonyDossierModalProps) {
  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <AnimatePresence>
        {isOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <m.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: motionTokens.duration.fast }}
                className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
              >
                <Dialog.Content asChild>
                  <m.div
                    initial={{ opacity: 0, scale: 0.94, rotateX: 6, y: 20 }}
                    animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94, rotateX: 6, y: 20 }}
                    transition={{
                      duration: motionTokens.duration.base,
                      ease: motionTokens.easing.easeOutExpo,
                    }}
                    className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FFFDF8] border border-gold/50 rounded-3xl p-6 sm:p-8 shadow-2xl"
                  >
                    {/* Sample Ribbon */}
                    <div className="absolute top-4 left-6 px-3 py-0.5 rounded-full bg-gold/15 border border-gold/40 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8C6527]">
                      Sample Blueprint
                    </div>

                    {/* Close Button */}
                    <Dialog.Close asChild>
                      <button
                        className="absolute top-4 right-5 w-9 h-9 rounded-full bg-[#FAF6EE] border border-[#EFE7D8] flex items-center justify-center text-charcoal/70 hover:text-charcoal hover:border-gold transition-colors cursor-pointer"
                        aria-label="Close dossier preview"
                      >
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </Dialog.Close>

                    {/* Header */}
                    <div className="flex items-center gap-3 mt-4 mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-[#FAF6EE] border border-gold/40 flex items-center justify-center text-gold">
                        <DocumentIcon size={24} />
                      </div>
                      <div>
                        <Dialog.Title className="font-heading font-normal text-2xl sm:text-3xl text-charcoal">
                          Ceremony Dossier Preview
                        </Dialog.Title>
                      </div>
                    </div>

                    <Dialog.Description className="text-sm text-charcoal/75 leading-relaxed mb-6 font-body">
                      Every family receives a tailored, printed and digital Ceremony Dossier before the wedding day. It leaves zero ambiguity for hosts, wedding planners, or pandits.
                    </Dialog.Description>

                    {/* Dossier Mockup Cards */}
                    <div className="space-y-4">
                      <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#EFE7D8]">
                        <div className="flex items-center gap-2 mb-2 text-xs font-semibold uppercase tracking-wider text-gold-darker">
                          <CheckCircleIcon size={14} className="text-gold" />
                          <span>Section 1: Verified Muhurat &amp; Sankalpa</span>
                        </div>
                        <p className="text-xs text-charcoal/70 leading-relaxed">
                          Exact lagna muhurat windows calculated by Gurukul jyotish scholars, with Gotra, Pravara, and kuldevata invocations documented in Sanskrit with clear English phonetic guides.
                        </p>
                      </div>

                      <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#EFE7D8]">
                        <div className="flex items-center gap-2 mb-2 text-xs font-semibold uppercase tracking-wider text-gold-darker">
                          <CheckCircleIcon size={14} className="text-gold" />
                          <span>Section 2: Ritual by Ritual Sequence</span>
                        </div>
                        <p className="text-xs text-charcoal/70 leading-relaxed">
                          Minute-by-minute order of ceremonies (Ganesh Pujan, Kanyadaan, Vivah Homa, Saptapadi, Sindoor Daan), clarifying who sits where, what elders do, and estimated durations.
                        </p>
                      </div>

                      <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#EFE7D8]">
                        <div className="flex items-center gap-2 mb-2 text-xs font-semibold uppercase tracking-wider text-gold-darker">
                          <CheckCircleIcon size={14} className="text-gold" />
                          <span>Section 3: Comprehensive Samagri Checklist</span>
                        </div>
                        <p className="text-xs text-charcoal/70 leading-relaxed">
                          Clear distinction between items provided in our curated samagri kit (pure cow ghee, sacred woods, dharba grass, navadhanya) and fresh items arranged by family (garlands, fruits).
                        </p>
                      </div>

                      <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#EFE7D8]">
                        <div className="flex items-center gap-2 mb-2 text-xs font-semibold uppercase tracking-wider text-gold-darker">
                          <CheckCircleIcon size={14} className="text-gold" />
                          <span>Section 4: Sacred Vows with Translations</span>
                        </div>
                        <p className="text-xs text-charcoal/70 leading-relaxed">
                          The Seven Sacred Steps (Saptapadi) and Pratigya mantras in Sanskrit, accompanied by poetic translations in English and Hindi so guests follow the spiritual beauty.
                        </p>
                      </div>
                    </div>

                    {/* Footer CTA */}
                    <div className="mt-8 pt-5 border-t border-[#EFE7D8] flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="flex items-center gap-2 text-xs text-charcoal/60">
                        <ShieldCheckIcon size={16} className="text-gold" />
                        <span>Provided with Complete &amp; Destination packages</span>
                      </div>
                      <a
                        href={buildWhatsAppLink({ pageContext: "Ceremony Dossier Enquiry" })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-vermilion hover:bg-[#8F2420] text-white text-xs font-medium transition-colors text-center shadow-2xs"
                      >
                        Request Sample Dossier on WhatsApp
                      </a>
                    </div>
                  </m.div>
                </Dialog.Content>
              </m.div>
            </Dialog.Overlay>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
