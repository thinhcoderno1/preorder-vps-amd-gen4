"use client";

import React, { useState } from "react";
import { FAQ_ITEMS } from "@/lib/data/faq";
import { Badge } from "@/components/ui/Badge";
import { ChevronDown, HelpCircle } from "lucide-react";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  // Split into 2 columns (8 items each)
  const col1 = FAQ_ITEMS.slice(0, 8);
  const col2 = FAQ_ITEMS.slice(8, 16);

  return (
    <section id="faq" className="bg-paper text-text-on-light py-20 lg:py-24 border-b border-border-light">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <Badge variant="accent">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>GIẢI ĐÁP THẮC MẮC</span>
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-on-light">
            Một Số Câu Hỏi Thường Gặp
          </h2>
          <p className="text-base sm:text-lg text-text-on-light-muted">
            Tất cả thông tin chi tiết về chính sách, kỹ thuật và quyền lợi của chương trình Pre-order VPS AMD Gen 4.
          </p>
        </div>

        {/* 2-Column Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Column 1 */}
          <div className="space-y-4">
            {col1.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={item.id}
                  className="rounded-md bg-white border border-border-light overflow-hidden transition-all shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    className="w-full p-5 text-left flex items-start justify-between gap-4 font-semibold text-sm sm:text-base text-text-on-light hover:text-accent transition-colors"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${item.id}`}
                    id={`faq-question-${item.id}`}
                  >
                    <span className="leading-snug">{item.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-accent shrink-0 mt-0.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-answer-${item.id}`}
                      role="region"
                      aria-labelledby={`faq-question-${item.id}`}
                      className="px-5 pb-5 pt-1 text-xs sm:text-sm text-text-on-light-muted leading-relaxed border-t border-border-light/60 animate-fade-in-up"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Column 2 */}
          <div className="space-y-4">
            {col2.map((item, index) => {
              const actualIndex = index + 8;
              const isOpen = openIndex === actualIndex;

              return (
                <div
                  key={item.id}
                  className="rounded-md bg-white border border-border-light overflow-hidden transition-all shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(actualIndex)}
                    className="w-full p-5 text-left flex items-start justify-between gap-4 font-semibold text-sm sm:text-base text-text-on-light hover:text-accent transition-colors"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${item.id}`}
                    id={`faq-question-${item.id}`}
                  >
                    <span className="leading-snug">{item.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-accent shrink-0 mt-0.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-answer-${item.id}`}
                      role="region"
                      aria-labelledby={`faq-question-${item.id}`}
                      className="px-5 pb-5 pt-1 text-xs sm:text-sm text-text-on-light-muted leading-relaxed border-t border-border-light/60 animate-fade-in-up"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
