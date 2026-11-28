"use client";

import React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { cn } from "@/lib/utils";

export interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  className?: string;
  defaultOpenId?: string;
}

export function Accordion({
  items,
  allowMultiple = false,
  className = "",
  defaultOpenId,
}: AccordionProps) {
  const defaultValue = defaultOpenId || items[0]?.id;

  if (allowMultiple) {
    return (
      <AccordionPrimitive.Root
        type="multiple"
        defaultValue={defaultValue ? [defaultValue] : undefined}
        className={cn("divide-y divide-[#E8DFD3] border-y border-[#E8DFD3]", className)}
      >
        {items.map((item) => (
          <AccordionSingleItem key={item.id} item={item} />
        ))}
      </AccordionPrimitive.Root>
    );
  }

  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      defaultValue={defaultValue}
      className={cn("divide-y divide-[#E8DFD3] border-y border-[#E8DFD3]", className)}
    >
      {items.map((item) => (
        <AccordionSingleItem key={item.id} item={item} />
      ))}
    </AccordionPrimitive.Root>
  );
}

function AccordionSingleItem({ item }: { item: AccordionItem }) {
  return (
    <AccordionPrimitive.Item value={item.id} className="py-2 group">
      <AccordionPrimitive.Header className="flex">
        <AccordionPrimitive.Trigger className="w-full flex justify-between items-center text-left py-4 px-2 text-base sm:text-lg font-heading font-normal text-charcoal hover:text-gold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold rounded-lg cursor-pointer">
          <span className="pr-4 leading-snug">{item.title}</span>
          {/* Plus-to-Cross rotation indicator */}
          <span className="w-8 h-8 rounded-full bg-[#FFFDF8] border border-gold/40 flex items-center justify-center shrink-0 text-gold group-hover:border-gold group-hover:bg-gold/10 transition-all shadow-2xs">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-300 ease-out group-data-[state=open]:rotate-45"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </span>
        </AccordionPrimitive.Trigger>
      </AccordionPrimitive.Header>

      <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
        {/* Seamless editorial text expansion without awkward double-boxed container */}
        <div className="pt-1 pb-5 pl-4 pr-2 border-l-2 border-gold/45 text-charcoal/80 leading-relaxed text-sm md:text-base font-body">
          {item.content}
        </div>
      </AccordionPrimitive.Content>
    </AccordionPrimitive.Item>
  );
}

export default Accordion;
