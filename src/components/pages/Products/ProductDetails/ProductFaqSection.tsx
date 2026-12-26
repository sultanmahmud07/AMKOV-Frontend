"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { IProductFaq } from "@/types/product.interface";

interface ProductFaqSectionProps {
  productName?: string;
  faqs: IProductFaq[];
}

export default function ProductFaqSection({
  productName,
  faqs,
}: ProductFaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!faqs || faqs.length === 0) return null;

  return (
    <section
      aria-labelledby="product-faq-heading"
      className="main-container py-12 border-t border-gray-100 mt-12"
    >
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="space-y-3 text-center md:text-left">
          <h2
            id="product-faq-heading"
            className="text-2xl md:text-3xl font-extrabold text-[#023047]"
          >
            Product FAQs &amp; OEM/Wholesale Specs
          </h2>
          <p className="text-gray-500 text-sm">
            Answers to common product, customization, supply, and certification
            questions about the {productName || "camera"}.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `product-faq-panel-${index}`;
            const buttonId = `product-faq-button-${index}`;

            return (
              <div
                key={`${faq.question}-${index}`}
                className="bg-white rounded-2xl shadow-xs border border-gray-100 overflow-hidden transition-colors hover:border-[#3A9AFF]/30"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full p-5 sm:p-6 text-left font-bold text-[#023047] text-base sm:text-lg flex items-start justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#3A9AFF]"
                  >
                    <span className="flex items-start gap-3">
                      <span className="text-[#3A9AFF] font-black shrink-0">Q:</span>
                      <span>{faq.question}</span>
                    </span>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={`shrink-0 mt-1 text-gray-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#3A9AFF]" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0"
                >
                  <p className="text-gray-600 text-sm pl-7 leading-relaxed border-t border-gray-100 pt-4">
                    <strong className="text-[#023047]">A:</strong> {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
