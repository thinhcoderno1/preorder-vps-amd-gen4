import React from "react";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Headset, Sparkles } from "lucide-react";

export function CtaSection() {
  return (
    <section className="bg-ink text-text-on-dark py-20 lg:py-24 border-b border-border-dark relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-accent/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 relative z-10">
        <div className="bg-surface-2 border border-border-dark rounded-md p-8 sm:p-12 lg:p-16 text-center max-w-4xl mx-auto space-y-6 shadow-2xl">
          <div className="inline-flex items-center gap-2 bg-accent-soft text-accent text-xs font-semibold px-3.5 py-1.5 rounded-pill border border-accent/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SỐ LƯỢNG GIỚI HẠN · GIẢM 30% TRỌN ĐỜI</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
            Sẵn Sàng Nâng Tầm Hạ Tầng Với
            <span className="block text-accent mt-1">VPS AMD EPYC Gen 4?</span>
          </h2>

          <p className="text-sm sm:text-base text-text-on-dark-muted max-w-2xl mx-auto leading-relaxed">
            Đăng ký Pre-order ngay hôm nay để giữ mức giá ưu đãi trọn đời và nhận hỗ trợ di chuyển dữ liệu hoàn toàn miễn phí từ đội ngũ chuyên gia của InterData.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button href="#pricing" variant="primary" size="lg" className="w-full sm:w-auto gap-2">
              <span>Đăng ký Pre-order ngay</span>
              <ArrowRight className="w-4 h-4" />
            </Button>

            <Button
              href="https://interdata.vn/contact"
              variant="secondary-dark"
              size="lg"
              className="w-full sm:w-auto gap-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Headset className="w-4 h-4 text-accent" />
              <span>Liên hệ tư vấn 24/7</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
