import React from "react";
import { TIMELINE_MILESTONES } from "@/lib/data/preorder";
import { Badge } from "@/components/ui/Badge";
import { Calendar, CheckCircle2, Clock, Sparkles } from "lucide-react";

export function TimelineSection() {
  return (
    <section className="bg-ink text-text-on-dark py-20 lg:py-24 border-b border-border-dark">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-3">
          <Badge variant="accent">
            <Calendar className="w-3.5 h-3.5" />
            <span>LỘ TRÌNH TRIỂN KHAI</span>
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Thời Gian Mở Bán VPS AMD Gen 4 Chính Thức
          </h2>
          <p className="text-base sm:text-lg text-text-on-dark-muted">
            Toàn bộ hệ thống máy chủ sẽ hoàn tất đóng gói và sẵn sàng bàn giao chính thức trong <span className="text-white font-semibold">Tháng 10</span>.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {TIMELINE_MILESTONES.map((milestone, idx) => {
            const isActive = milestone.status === "active";

            return (
              <div
                key={idx}
                className={`relative p-6 rounded-md border flex flex-col justify-between transition-all ${
                  isActive
                    ? "bg-surface-2 border-accent shadow-lg shadow-accent/5 ring-1 ring-accent/30"
                    : "bg-surface-2/60 border-border-dark"
                }`}
              >
                <div>
                  {/* Phase & Time Label */}
                  <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-border-dark/60">
                    <span className="text-xs font-mono font-bold text-accent uppercase">
                      {milestone.phase}
                    </span>
                    <span
                      className={`text-xs px-2.5 py-0.5 rounded-pill font-medium ${
                        isActive
                          ? "bg-accent text-white"
                          : "bg-surface-3 text-text-on-dark-muted border border-border-dark"
                      }`}
                    >
                      {milestone.time}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold text-white tracking-tight mb-2 flex items-center gap-2">
                    {isActive ? (
                      <Sparkles className="w-4 h-4 text-accent shrink-0" />
                    ) : (
                      <Clock className="w-4 h-4 text-text-on-dark-muted shrink-0" />
                    )}
                    <span>{milestone.title}</span>
                  </h3>

                  <p className="text-xs sm:text-sm text-text-on-dark-muted leading-relaxed">
                    {milestone.description}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-border-dark/40 flex items-center gap-2 text-xs">
                  {isActive ? (
                    <span className="text-signal-up font-semibold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-signal-up animate-ping" />
                      Đang nhận đặt trước (Pre-order)
                    </span>
                  ) : (
                    <span className="text-text-on-dark-muted flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Chuẩn bị mở bán chính thức
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
