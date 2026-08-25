import React from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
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
      {/* Subtle Background Red Ambient Glow behind visual */}
      <div className="absolute top-1/4 right-10 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-1/3 w-[300px] h-[300px] bg-orange-600/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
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
              VPS AMD EPYC Gen 4
              <span className="block text-accent mt-1">Sức Mạnh Zen 4 & RAM DDR5</span>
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

          {/* Right Column (45% / 5 cols) - Seamless Chip Visual */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <div className="relative w-full max-w-[460px] aspect-[4/3] sm:aspect-square flex items-center justify-center">
              {/* Soft Ambient Ring */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-accent/20 via-orange-500/10 to-transparent blur-2xl -z-10" />

              {/* Seamless Chip Image with Mask Overlay */}
              <div className="relative w-full h-full hero-image-mask flex items-center justify-center">
                <Image
                  src="https://www.amd.com/content/dam/amd/en/images/products/data-centers/2648492-epyc-4004-teaser.jpg"
                  alt="Vi xử lý máy chủ AMD EPYC Gen 4 thế hệ mới cho hạ tầng Cloud VPS"
                  fill
                  priority
                  unoptimized
                  className="object-contain filter contrast-[1.05] brightness-95"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 480px"
                />
              </div>

              {/* Overlay Badge */}
              <div className="absolute -bottom-2 -left-2 sm:bottom-4 sm:left-4 bg-surface-2/95 border border-border-dark/80 rounded-sm p-3 shadow-xl backdrop-blur-md flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-signal-up animate-pulse" />
                <div>
                  <div className="text-xs font-semibold text-white">Sẵn sàng phân bổ</div>
                  <div className="text-[10px] text-text-on-dark-muted">Khai phóng hiệu năng Zen 4</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
