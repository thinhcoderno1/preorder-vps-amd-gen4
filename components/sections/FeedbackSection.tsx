"use client";

import React from "react";
import { CUSTOMER_FEEDBACKS } from "@/lib/data/feedbacks";
import { Badge } from "@/components/ui/Badge";
import { MessageSquareQuote, Star } from "lucide-react";

export function FeedbackSection() {
  // Duplicate array for continuous marquee loop
  const feedbacksLoop = [...CUSTOMER_FEEDBACKS, ...CUSTOMER_FEEDBACKS];

  return (
    <section className="bg-paper text-text-on-light py-20 lg:py-24 border-b border-border-light overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 mb-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="accent">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>ĐÁNH GIÁ THỰC TẾ</span>
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-on-light">
            Khách Hàng Nói Gì Về InterData?
          </h2>
          <p className="text-base sm:text-lg text-text-on-light-muted">
            Hơn 15.000+ cá nhân và doanh nghiệp đã tin tưởng lựa chọn hạ tầng lưu trữ của chúng tôi.
          </p>
        </div>
      </div>

      {/* Infinite Marquee Carousel */}
      <div className="relative w-full overflow-hidden marquee-container py-4">
        {/* Left / Right edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-paper to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-paper to-transparent z-10 pointer-events-none" />

        <div className="flex gap-6 w-max animate-marquee marquee-track">
          {feedbacksLoop.map((fb, idx) => (
            <div
              key={`${fb.id}-${idx}`}
              className="w-[340px] sm:w-[380px] p-6 rounded-md bg-white border border-border-light shadow-card-light flex flex-col justify-between shrink-0"
            >
              <div className="space-y-4">
                {/* 5 Stars Rating */}
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(fb.rating)].map((_, sIdx) => (
                    <Star key={sIdx} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-xs sm:text-sm text-text-on-light leading-relaxed italic">
                  &ldquo;{fb.content}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 mt-4 border-t border-border-light flex items-center gap-3">
                <div className="w-10 h-10 rounded-sm bg-ink text-white font-bold text-xs flex items-center justify-center font-mono">
                  {fb.avatarText}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-text-on-light tracking-tight">
                    {fb.author}
                  </h4>
                  <p className="text-[11px] text-accent font-semibold">
                    {fb.position} · {fb.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
