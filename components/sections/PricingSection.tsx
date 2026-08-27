import React from "react";
import { PRICING_PLANS } from "@/lib/data/pricing";
import { formatVND } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Check, Cpu, Zap, HardDrive, Network, Globe, Shield, Sparkles } from "lucide-react";

export function PricingSection() {
  return (
    <section id="pricing" className="bg-paper text-text-on-light py-20 lg:py-24 border-b border-border-light">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-3">
          <div className="flex items-center justify-center gap-2">
            <Badge variant="accent">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ƯU ĐÃI ĐẶT TRƯỚC</span>
            </Badge>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-on-light">
            Bảng Giá Pre-Order VPS AMD Gen 4
          </h2>
          <p className="text-base sm:text-lg text-text-on-light-muted">
            Nhận mức giá ưu đãi giảm 30% vĩnh viễn và ưu tiên đầu tiên khi mở bán chính thức.
          </p>
        </div>

        {/* 4 Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PRICING_PLANS.map((plan) => {
            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-md bg-white border transition-all duration-200 hover:-translate-y-1.5 ${
                  plan.popular
                    ? "border-accent shadow-card-light ring-2 ring-accent/20 scale-[1.02] z-10 hover:shadow-lg"
                    : "border-border-light hover:border-text-on-light-muted/30 shadow-sm hover:shadow-md"
                } p-6`}
              >
                {/* Popular Tag */}
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20">
                    <span className="bg-accent text-white text-[10px] font-bold uppercase tracking-wider py-1 px-3.5 rounded-pill shadow-sm whitespace-nowrap block">
                      Gói Phổ Biến
                    </span>
                  </div>
                )}

                <div>
                  {/* Title & Tagline */}
                  <div className="pt-2 pb-4 border-b border-border-light">
                    <h3 className="text-lg font-bold text-text-on-light tracking-tight">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-text-on-light-muted mt-1.5 min-h-[34px] line-clamp-2">
                      {plan.tagline}
                    </p>
                  </div>

                  {/* Pricing Box */}
                  <div className="py-5 border-b border-border-light space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs line-through text-text-on-light-muted font-mono">
                        {formatVND(plan.originalPrice)}đ
                      </span>
                      <span className="text-[11px] font-semibold text-accent bg-accent-soft px-2 py-0.5 rounded-sm">
                        -{plan.discountPercent}%
                      </span>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-extrabold text-text-on-light tracking-tight">
                        {formatVND(plan.preorderPrice)}
                      </span>
                      <span className="text-xs font-medium text-text-on-light-muted">
                        đ / tháng
                      </span>
                    </div>
                  </div>

                  {/* Hardware Specs List */}
                  <div className="py-5 space-y-3 text-xs text-text-on-light">
                    <div className="flex items-center gap-2.5">
                      <Cpu className="w-4 h-4 text-accent shrink-0" />
                      <span className="font-semibold text-text-on-light">{plan.specs.cpu}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Zap className="w-4 h-4 text-accent shrink-0" />
                      <span>{plan.specs.ram}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <HardDrive className="w-4 h-4 text-accent shrink-0" />
                      <span>{plan.specs.storage}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Network className="w-4 h-4 text-accent shrink-0" />
                      <span>{plan.specs.bandwidth}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Globe className="w-4 h-4 text-accent shrink-0" />
                      <span>{plan.specs.ip}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Shield className="w-4 h-4 text-accent shrink-0" />
                      <span>{plan.specs.backup}</span>
                    </div>
                  </div>

                  {/* Key Highlights */}
                  <div className="pt-2 pb-5 border-t border-border-light space-y-2">
                    {plan.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-[11px] text-text-on-light-muted">
                        <Check className="w-3.5 h-3.5 text-signal-up shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pre-order Action Button */}
                <div className="pt-2">
                  <Button
                    href={plan.ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant={plan.popular ? "primary" : "secondary-light"}
                    size="md"
                    className="w-full font-bold"
                  >
                    Pre-order ngay
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footnote on Pricing Policy */}
        <div className="mt-12 text-center text-xs text-text-on-light-muted max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4">
          <span className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-signal-up" />
            <span>Giá cố định không tăng khi gia hạn</span>
          </span>
          <span className="hidden sm:inline text-text-on-light-muted/40">•</span>
          <span className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-signal-up" />
            <span>Hỗ trợ chuyển đổi website 0đ</span>
          </span>
          <span className="hidden sm:inline text-text-on-light-muted/40">•</span>
          <span className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-signal-up" />
            <span>Bàn giao máy đầu Tháng 10</span>
          </span>
        </div>
      </div>
    </section>
  );
}
