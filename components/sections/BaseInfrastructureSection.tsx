import React from "react";
import { INFRASTRUCTURE_CARDS, InfrastructureCard } from "@/lib/data/infrastructure";
import { Badge } from "@/components/ui/Badge";
import { Cpu, HardDrive, Zap, Network, Globe, Building2, Server } from "lucide-react";

export function BaseInfrastructureSection() {
  const iconMap = {
    Cpu: Cpu,
    HardDrive: HardDrive,
    Zap: Zap,
    Network: Network,
    Globe: Globe,
    Building2: Building2,
  };

  return (
    <section className="bg-white text-text-on-light py-20 lg:py-24 border-b border-border-light">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <Badge variant="accent">
            <Server className="w-3.5 h-3.5" />
            <span>NỀN TẢNG TIÊU CHUẨN</span>
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-on-light">
            Nền Tảng Hạ Tầng VPS AMD Gen 4
          </h2>
          <p className="text-base sm:text-lg text-text-on-light-muted">
            Mỗi nút tính toán đều được cấu thành từ các linh kiện phần cứng Enterprise cao cấp nhất.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INFRASTRUCTURE_CARDS.map((card) => {
            const IconComponent = iconMap[card.iconName];

            return (
              <div
                key={card.id}
                className="flex flex-col justify-between p-6 rounded-md bg-paper border border-border-light hover:border-text-on-light-muted/30 transition-all duration-200 group"
              >
                <div className="space-y-4">
                  {/* Icon Header */}
                  <div className="w-12 h-12 rounded-sm bg-white border border-border-light flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                    <IconComponent className="w-6 h-6 transition-transform group-hover:scale-110" />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-text-on-light tracking-tight">
                      {card.title}
                    </h3>
                    <p className="text-xs text-accent font-semibold mt-0.5">
                      {card.subtitle}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-text-on-light-muted leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-border-light/80">
                  <span className="text-[11px] font-mono font-medium text-text-on-light-muted bg-white px-2.5 py-1 rounded-sm border border-border-light inline-block">
                    {card.specsHighlight}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
