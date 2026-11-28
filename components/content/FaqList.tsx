import type { Faq } from "@/content/schemas";
import { Accordion } from "@/components/ui/Accordion";

interface FaqListProps {
  faqs: Faq[];
  className?: string;
}

export function FaqList({ faqs, className = "" }: FaqListProps) {
  if (!faqs || faqs.length === 0) return null;

  const items = faqs.map((faq) => ({
    id: faq.id,
    title: faq.question,
    content: <p>{faq.answer}</p>,
  }));

  return <Accordion items={items} className={className} />;
}
