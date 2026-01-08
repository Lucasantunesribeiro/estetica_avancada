"use client";

import { FAQ } from "@/lib/content";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQAccordionProps {
  faqs: FAQ[];
  category?: FAQ["category"];
}

export function FAQAccordion({ faqs, category }: FAQAccordionProps) {
  const filteredFaqs = category
    ? faqs.filter((faq) => faq.category === category)
    : faqs;

  return (
    <Accordion type="single" collapsible className="w-full space-y-3">
      {filteredFaqs.map((faq) => (
        <AccordionItem
          key={faq.id}
          value={faq.id}
          className="bg-white border border-gray-200 rounded-lg px-6 data-[state=open]:shadow-sm"
        >
          <AccordionTrigger className="text-left hover:no-underline py-4">
            <span className="font-medium text-gray-900 pr-4">
              {faq.question}
            </span>
          </AccordionTrigger>
          <AccordionContent className="text-gray-600 leading-relaxed pb-4">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
