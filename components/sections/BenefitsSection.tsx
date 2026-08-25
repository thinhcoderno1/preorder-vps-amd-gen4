import React from "react";
import { GENERAL_BENEFITS } from "@/lib/data/benefits";
import { Badge } from "@/components/ui/Badge";
import { ShieldCheck, Activity, Terminal, Headphones, Sliders, TrendingUp, Award } from "lucide-react";

export function BenefitsSection() {
  const iconMap = {
    Activity: Activity,
    ShieldCheck: ShieldCheck,
    Terminal: Terminal,
    Headphones: Headphones,
    Sliders: Sliders,
    TrendingUp: TrendingUp,
  };

  return (
    <section className="bg-paper text-text-on-light py-20 lg:py-24 border-b border-border-light">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <Badge variant="accent">
            <Award className="w-3.5 h-3.5" />
            <span>CAM KẾT DỊCH VỤ</span>
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-on-light">
            Lợi Ích Khi Dùng VPS AMD Gen 4 Tại InterData
          </h2>
          <p className="text-base sm:text-lg text-text-on-light-muted">
            Trải nghiệm dịch vụ lưu trữ đám mây toàn diện với tiêu chuẩn vận hành và hỗ trợ hàng đầu.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GENERAL_BENEFITS.map((benefit) => {
            const IconComponent = iconMap[benefit.iconName];

            return (
              <div
                key={benefit.id}
                className="p-6 rounded-md bg-white border border-border-light hover:border-text-on-light-muted/30 shadow-sm transition-all duration-200"
              >
                <div className="w-12 h-12 rounded-sm bg-paper border border-border-light flex items-center justify-center text-accent mb-4">
                  <IconComponent className="w-6 h-6" />
                </div>

                <h3 className="text-lg font-bold text-text-on-light tracking-tight">
                  {benefit.title}
                </h3>
                <p className="text-xs font-semibold text-accent mt-0.5 mb-2">
                  {benefit.subtitle}
                </p>

                <p className="text-xs sm:text-sm text-text-on-light-muted leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
