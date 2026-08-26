import React from "react";
import { PREORDER_BENEFITS } from "@/lib/data/preorder";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { BadgePercent, Rocket, ArrowRightLeft, Server, ArrowRight, Gift } from "lucide-react";

export function PreOrderBenefitsSection() {
  const iconMap = {
    BadgePercent: BadgePercent,
    Rocket: Rocket,
    ArrowRightLeft: ArrowRightLeft,
    Server: Server,
  };

  return (
    <section className="bg-white text-text-on-light py-20 lg:py-24 border-b border-border-light">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="bg-ink text-text-on-dark rounded-md border border-border-dark p-8 sm:p-12 lg:p-16 relative overflow-hidden">
          {/* Subtle Ambient Red Glow */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-accent/15 rounded-full blur-[100px] pointer-events-none" />

          {/* Header */}
          <div className="max-w-4xl mb-12 space-y-3">
            <Badge variant="accent">
              <Gift className="w-3.5 h-3.5" />
              <span>ĐẶC QUYỀN ĐẶT TRƯỚC</span>
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Lợi Ích Khi Pre-Order VPS AMD Gen 4
            </h2>
            <p className="text-base sm:text-lg text-text-on-dark-muted">
              Tiết kiệm tối đa chi phí đầu tư và trở thành những khách hàng đầu tiên khai phóng sức mạnh vi kiến trúc Zen 4.
            </p>
          </div>

          {/* 4 Pre-order Benefits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {PREORDER_BENEFITS.map((item) => {
              const IconComponent = iconMap[item.iconName];

              return (
                <div
                  key={item.id}
                  className="p-5 rounded-sm bg-surface-2 border border-border-dark hover:border-white/20 transition-colors"
                >
                  <div className="w-10 h-10 rounded-sm bg-surface-3 border border-border-dark flex items-center justify-center text-accent mb-3">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs text-accent font-medium mt-1 mb-2">
                    {item.subtitle}
                  </p>
                  <p className="text-xs text-text-on-dark-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Pre-order Action Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-border-dark/70">
            <div className="text-xs text-text-on-dark-muted">
              <span className="text-white font-semibold block text-sm mb-0.5">
                Số lượng cổng máy chủ Pre-order có giới hạn
              </span>
              Ưu đãi giảm 30% sẽ tự động kết thúc khi đủ chỉ tiêu phân bổ ban đầu.
            </div>

            <Button href="#pricing" variant="primary" size="lg" className="gap-2 shrink-0">
              <span>Đăng ký giữ chỗ Pre-order</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
