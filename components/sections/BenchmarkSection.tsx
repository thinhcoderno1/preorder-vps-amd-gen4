"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { BENCHMARK_SLIDES } from "@/lib/data/benchmarks";
import { Badge } from "@/components/ui/Badge";
import { ChevronLeft, ChevronRight, CheckCircle, BarChart3 } from "lucide-react";

export function BenchmarkSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % BENCHMARK_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + BENCHMARK_SLIDES.length) % BENCHMARK_SLIDES.length);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        prevSlide();
      } else if (e.key === "ArrowRight") {
        nextSlide();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  const activeSlide = BENCHMARK_SLIDES[activeIndex];

  return (
    <section className="bg-ink text-text-on-dark py-20 lg:py-28 border-b border-border-dark">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14 space-y-3">
          <Badge variant="accent">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>KIỂM THỬ THỰC TẾ</span>
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Hiệu Suất Máy Chủ VPS AMD Gen 4
          </h2>
          <p className="text-base sm:text-lg text-text-on-dark-muted">
            Kết quả benchmark đo kiểm trực tiếp trên hệ thống máy chủ thực tế tại InterData.
          </p>
        </div>

        {/* 2-Column Benchmark Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column (Slider - 7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Slide Navigation Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none" role="tablist">
              {BENCHMARK_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => setActiveIndex(idx)}
                  role="tab"
                  aria-selected={activeIndex === idx}
                  aria-controls={`benchmark-panel-${slide.id}`}
                  className={`px-4 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap ${
                    activeIndex === idx
                      ? "bg-accent text-white"
                      : "bg-surface-2 text-text-on-dark-muted hover:text-white border border-border-dark"
                  }`}
                >
                  {slide.badge}
                </button>
              ))}
            </div>

            {/* Image Container with Slider Controls */}
            <div className="relative aspect-[16/10] w-full rounded-md overflow-hidden bg-surface-2 border border-border-dark shadow-2xl">
              <Image
                src={activeSlide.imageSrc}
                alt={activeSlide.imageAlt}
                fill
                unoptimized
                className="object-contain p-2"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 680px"
              />

              {/* Prev / Next Buttons */}
              <button
                onClick={prevSlide}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-sm bg-black/70 hover:bg-accent text-white flex items-center justify-center backdrop-blur-md transition-colors border border-border-dark"
                aria-label="Ảnh benchmark trước"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-sm bg-black/70 hover:bg-accent text-white flex items-center justify-center backdrop-blur-md transition-colors border border-border-dark"
                aria-label="Ảnh benchmark tiếp theo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Dot Indicators */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/80 px-3 py-1.5 rounded-pill backdrop-blur-md border border-border-dark">
                {BENCHMARK_SLIDES.map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    onClick={() => setActiveIndex(dotIdx)}
                    className={`h-2 rounded-pill transition-all ${
                      activeIndex === dotIdx ? "w-6 bg-accent" : "w-2 bg-white/40 hover:bg-white"
                    }`}
                    aria-label={`Chuyển tới slide ${dotIdx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (Synced Explanation - 5 cols) */}
          <div
            id={`benchmark-panel-${activeSlide.id}`}
            role="tabpanel"
            className="lg:col-span-5 space-y-6 bg-surface-2 p-6 sm:p-8 rounded-md border border-border-dark"
          >
            <div className="space-y-2">
              <div className="text-xs font-mono font-bold text-accent uppercase tracking-wider">
                {activeSlide.category}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {activeSlide.title}
              </h3>
              <p className="text-xs sm:text-sm text-text-on-dark-muted leading-relaxed">
                {activeSlide.summary}
              </p>
            </div>

            {/* Metric Boxes */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {activeSlide.metrics.map((metric, mIdx) => (
                <div
                  key={mIdx}
                  className="p-3 bg-surface-3 border border-border-dark rounded-sm"
                >
                  <div className="text-xs text-text-on-dark-muted">{metric.label}</div>
                  <div className="text-base sm:text-lg font-bold text-white font-mono mt-0.5">
                    {metric.value}
                  </div>
                  {metric.note && (
                    <div className="text-[10px] text-signal-up font-medium mt-0.5">
                      {metric.note}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Details List */}
            <div className="space-y-2.5 pt-2 border-t border-border-dark/60 text-xs text-text-on-dark-muted">
              {activeSlide.details.map((detail, dIdx) => (
                <div key={dIdx} className="flex items-start gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
