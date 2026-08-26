import React from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Aurora } from "@/components/ui/Aurora";
import { GradientText } from "@/components/ui/GradientText";
import { Cpu, Zap, HardDrive, ShieldCheck, ArrowRight, Sparkles } from "lucide-react";

export function HeroSection() {
  const quickSpecs = [
    { icon: Cpu, label: "AMD Zen 4", sub: "Tiến trình 5nm" },
    { icon: Zap, label: "RAM DDR5", sub: "Bus 4800MHz+" },
    { icon: HardDrive, label: "NVMe U.2", sub: "Gen 4 Enterprise" },
    { icon: ShieldCheck, label: "Port ~1Gbps", sub: "Datacenter VN" },
  ];

  return (
    <section className="relative bg-ink text-text-on-dark pt-12 pb-20 lg:pt-16 lg:pb-28 overflow-hidden border-b border-border-dark">
      <div className="hero-aurora absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <Aurora />
      </div>
      <div className="hero-aurora-shade absolute inset-0 z-[1] pointer-events-none" aria-hidden="true" />

      {/* Subtle Background Red Ambient Glow behind visual */}
      <div className="absolute top-1/4 right-10 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-1/3 w-[300px] h-[300px] bg-orange-600/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column (55% / 7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="accent">
                <Sparkles className="w-3.5 h-3.5" />
                <span>PRE-ORDER · SẮP MỞ BÁN</span>
              </Badge>
              <span className="text-xs uppercase tracking-widest text-text-on-dark-muted font-mono">
                THẾ HỆ MỚI 2026
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.6rem] font-bold tracking-tight text-white leading-[1.12]">
              VPS AMD EPYC Gen 4{" "}
              <GradientText animationSpeed={9}>Sức Mạnh Zen 4 & DDR5</GradientText>
            </h1>

            <p className="text-base sm:text-lg text-text-on-dark-muted leading-relaxed max-w-[65ch]">
              Trải nghiệm bước nhảy vọt về năng lực xử lý với vi kiến trúc Zen 4 (5nm), bộ nhớ RAM DDR5 12 kênh, ổ cứng Enterprise SSD NVMe U.2 Gen 4 và hạ tầng kết nối ~1Gbps tại trung tâm dữ liệu tiêu chuẩn quốc tế tại Việt Nam.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Button href="#pricing" variant="primary" size="lg" className="gap-2">
                <span>Đăng ký Pre-order ngay</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button href="#pricing" variant="secondary-dark" size="lg">
                Xem bảng giá cấu hình
              </Button>
            </div>

            {/* Quick Specs Bar */}
            <div className="pt-8 border-t border-border-dark/70 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {quickSpecs.map((spec) => {
                const Icon = spec.icon;
                return (
                  <div
                    key={spec.label}
                    className="p-3 bg-surface-2 border border-border-dark rounded-sm hover:border-white/20 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Icon className="w-4 h-4 text-accent shrink-0" />
                      <span className="text-xs font-semibold text-white tracking-tight">
                        {spec.label}
                      </span>
                    </div>
                    <p className="text-[11px] text-text-on-dark-muted font-medium pl-6">
                      {spec.sub}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column (45% / 5 cols) - Seamless hero visual */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <div
              className="seamless-hero-visual w-full max-w-[520px]"
              role="img"
              aria-label="Minh họa máy chủ AMD EPYC Gen 4 kết nối với hạ tầng VPS"
            >
              <div className="seamless-hero-ambient" aria-hidden="true" />

              <div className="seamless-hero-image" aria-hidden="true">
                <Image
                  src="https://www.amd.com/content/dam/amd/en/images/products/data-centers/2648492-epyc-4004-teaser.jpg"
                  alt=""
                  fill
                  priority
                  unoptimized
                  className="object-contain"
                  sizes="(max-width: 640px) 100vw, (max-width: 1200px) 44vw, 540px"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
