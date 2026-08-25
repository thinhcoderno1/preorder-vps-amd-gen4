"use client";

import React, { useState } from "react";
import { SEO_ARTICLE_DATA } from "@/lib/data/seo-content";
import { Badge } from "@/components/ui/Badge";
import { ChevronDown, BookOpen } from "lucide-react";

export function InfoSection() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="bg-white text-text-on-light py-20 lg:py-24 border-b border-border-light">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <Badge variant="accent">
            <BookOpen className="w-3.5 h-3.5" />
            <span>KIẾN THỨC CHUYÊN SÂU</span>
          </Badge>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-text-on-light">
            Tìm Hiểu Về Pre-Order VPS AMD Gen 4 DDR5
          </h2>
          <p className="text-sm sm:text-base text-text-on-light-muted">
            {SEO_ARTICLE_DATA.subTitle}
          </p>
        </div>

        {/* Article Container with Collapsible View & Fade Overlay */}
        <div className="relative">
          <div
            className={`prose prose-slate max-w-none text-xs sm:text-sm text-text-on-light-muted leading-relaxed space-y-6 overflow-hidden transition-all duration-500 ease-in-out ${
              isExpanded ? "max-h-[5000px]" : "max-h-[380px]"
            }`}
            id="seo-info-content"
          >
            {/* Intro Paragraph */}
            <p className="text-sm sm:text-base text-text-on-light font-medium leading-relaxed bg-paper p-5 rounded-md border border-border-light">
              {SEO_ARTICLE_DATA.intro}
            </p>

            {/* Sections */}
            {SEO_ARTICLE_DATA.sections.map((section, idx) => (
              <div key={idx} className="space-y-4 pt-4">
                <h3 className="text-base sm:text-lg font-bold text-text-on-light tracking-tight border-l-2 border-accent pl-3">
                  {section.title}
                </h3>

                {section.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx} className="whitespace-pre-line">
                    {paragraph}
                  </p>
                ))}

                {/* Optional Spec Table */}
                {section.table && (
                  <div className="overflow-x-auto my-4">
                    <table className="w-full text-left border-collapse border border-border-light text-xs">
                      <thead>
                        <tr className="bg-paper text-text-on-light font-semibold">
                          {section.table.headers.map((head, hIdx) => (
                            <th
                              key={hIdx}
                              className="p-3 border border-border-light uppercase tracking-wider"
                            >
                              {head}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className={rIdx % 2 === 0 ? "bg-white" : "bg-paper/40"}
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`p-3 border border-border-light ${
                                  cIdx === 0
                                    ? "font-medium text-text-on-light"
                                    : cIdx === 2
                                    ? "font-semibold text-accent"
                                    : ""
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Bottom Gradient Fade Overlay (Only shown when collapsed) */}
          {!isExpanded && (
            <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none" />
          )}
        </div>

        {/* Toggle Button */}
        <div className="mt-8 text-center relative z-10">
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            aria-expanded={isExpanded}
            aria-controls="seo-info-content"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-sm bg-paper hover:bg-border-light/60 border border-border-light text-xs sm:text-sm font-semibold text-text-on-light transition-all duration-200 shadow-sm group"
          >
            <span>{isExpanded ? "Thu gọn nội dung" : "Xem thêm chi tiết"}</span>
            <ChevronDown
              className={`w-4 h-4 text-accent transition-transform duration-200 ${
                isExpanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
