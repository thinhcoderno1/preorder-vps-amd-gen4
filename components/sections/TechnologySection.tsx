import React from "react";
import Image from "next/image";
import { TECHNOLOGY_ITEMS } from "@/lib/data/technology";
import { Badge } from "@/components/ui/Badge";
import { CheckCircle2, Cpu } from "lucide-react";

export function TechnologySection() {
  return (
    <section className="bg-ink text-text-on-dark py-20 lg:py-28 border-b border-border-dark relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-4xl mb-16 lg:mb-20 space-y-3">
          <Badge variant="accent">
            <Cpu className="w-3.5 h-3.5" />
            <span>KIẾN TRÚC & PHẦN CỨNG</span>
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Sức Mạnh Đột Phá Từ AMD EPYC Gen 4
          </h2>
          <p className="text-base sm:text-lg text-text-on-dark-muted">
            Khám phá chiều sâu công nghệ phần cứng đột phá đưa hiệu suất máy chủ ảo lên tầm cao mới.
          </p>
        </div>

        {/* 3 Zig-Zag Feature Blocks */}
        <div className="space-y-24">
          {TECHNOLOGY_ITEMS.map((item) => {
            const isImageOnRight = item.imageOnRight;

            return (
              <div
                key={item.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
              >
                {/* Text Content */}
                <div
                  className={`lg:col-span-6 space-y-6 ${
                    isImageOnRight ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="text-xs font-mono font-bold tracking-wider text-accent uppercase">
                    {item.badge}
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight">
                    {item.title}
                  </h3>

                  <p className="text-sm sm:text-base text-text-on-dark-muted leading-relaxed">
                    {item.summary}
                  </p>

                  {/* 3 Metric Badges */}
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    {item.metrics.map((metric, mIdx) => (
                      <div
                        key={mIdx}
                        className="p-3 bg-surface-2 border border-border-dark rounded-sm"
                      >
                        <div className="text-base sm:text-lg font-extrabold text-white tracking-tight font-mono">
                          {metric.value}
                        </div>
                        <div className="text-[11px] text-text-on-dark-muted mt-0.5">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Bullet Points */}
                  <div className="space-y-2.5 pt-2 border-t border-border-dark/60">
                    {item.bulletPoints.map((point, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-on-dark-muted">
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Visual Image Container */}
                <div
                  className={`lg:col-span-6 ${
                    isImageOnRight ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full rounded-md overflow-hidden bg-surface-2 border border-border-dark group">
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 580px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent pointer-events-none" />

                    {/* Clean caption */}
                    <div className="absolute bottom-3 left-4 right-4 text-xs font-mono text-white/80 bg-ink/70 backdrop-blur-md px-3 py-1.5 rounded-sm border border-border-dark">
                      AMD EPYC™ 9004 Series Enterprise Architecture
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
