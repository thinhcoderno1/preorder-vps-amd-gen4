"use client";

import React from "react";
import { PRESS_ARTICLES } from "@/lib/data/press";
import { Badge } from "@/components/ui/Badge";
import { Newspaper, ArrowUpRight } from "lucide-react";

export function PressSection() {
  const pressLoop = [...PRESS_ARTICLES, ...PRESS_ARTICLES];

  return (
    <section className="bg-white text-text-on-light py-20 lg:py-24 border-b border-border-light overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 mb-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="accent">
            <Newspaper className="w-3.5 h-3.5" />
            <span>BÁO CHÍ ĐƯA TIN</span>
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-on-light">
            Báo Chí Nói Gì Về InterData?
          </h2>
          <p className="text-base sm:text-lg text-text-on-light-muted">
            Những dấu mốc phát triển hạ tầng số và hợp tác chiến lược được các cơ quan báo chí uy tín ghi nhận.
          </p>
        </div>
      </div>

      {/* Infinite Marquee of Press Cards */}
      <div className="relative w-full overflow-hidden marquee-container py-4">
        {/* Left / Right edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="flex gap-6 w-max animate-marquee-reverse marquee-track">
          {pressLoop.map((article, idx) => (
            <a
              key={`${article.id}-${idx}`}
              href={article.url}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="w-[320px] sm:w-[360px] p-6 rounded-md bg-paper border border-border-light hover:border-accent hover:shadow-card-light transition-all flex flex-col justify-between shrink-0 group"
            >
              <div className="space-y-3">
                {/* Press Source & Date */}
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-border-light">
                  <span className="text-xs font-bold text-accent tracking-wide uppercase">
                    {article.source}
                  </span>
                  <span className="text-[11px] font-mono text-text-on-light-muted">
                    {article.date}
                  </span>
                </div>

                {/* Article Title */}
                <h3 className="text-sm sm:text-base font-bold text-text-on-light group-hover:text-accent transition-colors line-clamp-2 leading-snug">
                  {article.title}
                </h3>

                {/* Quote */}
                <p className="text-xs text-text-on-light-muted line-clamp-3 leading-relaxed">
                  &ldquo;{article.quote}&rdquo;
                </p>
              </div>

              {/* Action Link */}
              <div className="pt-4 mt-4 border-t border-border-light flex items-center justify-between text-xs font-semibold text-text-on-light group-hover:text-accent transition-colors">
                <span>Đọc bài viết gốc</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
