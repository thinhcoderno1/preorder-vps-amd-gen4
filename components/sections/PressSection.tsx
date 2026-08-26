import Image from "next/image";
import { PRESS_ARTICLES } from "@/lib/data/press";
import { Badge } from "@/components/ui/Badge";
import { ArrowUpRight, Newspaper } from "lucide-react";

export function PressSection() {
  const pressLoop = [...PRESS_ARTICLES, ...PRESS_ARTICLES];

  return (
    <section className="overflow-hidden border-b border-border-light bg-white py-20 text-text-on-light lg:py-24">
      <div className="mx-auto mb-12 max-w-[1200px] px-6 lg:px-8">
        <div className="mx-auto max-w-4xl space-y-3 text-center">
          <Badge variant="accent">
            <Newspaper className="h-3.5 w-3.5" />
            <span>BÁO CHÍ ĐƯA TIN</span>
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-text-on-light sm:text-4xl">
            Báo Chí Nói Gì Về InterData?
          </h2>
          <p className="text-base text-text-on-light-muted sm:text-lg">
            Các dấu mốc về hạ tầng, công nghệ và hợp tác của InterData được ghi
            nhận trên nhiều kênh báo chí.
          </p>
        </div>
      </div>

      <div
        className="marquee-container relative w-full overflow-hidden py-4"
        aria-label="Bài viết báo chí về InterData"
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-24" />

        <div className="marquee-track flex w-max animate-marquee-reverse gap-6">
          {pressLoop.map((article, index) => (
            <a
              key={`${article.id}-${index}`}
              href={article.url}
              target="_blank"
              rel="nofollow noopener noreferrer"
              aria-label={`${article.title} — ${article.source}`}
              className="group flex w-[320px] shrink-0 snap-start flex-col overflow-hidden rounded-md border border-border-light bg-paper transition-all hover:border-accent hover:shadow-card-light sm:w-[360px]"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-border-light">
                <Image
                  src={article.thumbnail}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 320px, 360px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute bottom-3 left-3 flex h-9 w-[116px] items-center justify-center rounded-sm border border-white/80 bg-white px-3 shadow-card-light">
                  <Image
                    src={article.partnerLogo}
                    alt={`Logo ${article.source}`}
                    width={100}
                    height={24}
                    className="max-h-6 w-auto max-w-full object-contain"
                  />
                </div>
              </div>

              <div className="flex min-h-[176px] flex-1 flex-col p-5">
                <span className="text-[11px] font-bold uppercase tracking-wide text-accent">
                  {article.source}
                </span>
                <h3 className="mt-2 line-clamp-3 text-sm font-bold leading-relaxed text-text-on-light transition-colors group-hover:text-accent sm:text-base">
                  {article.title}
                </h3>
                <div className="mt-auto flex items-center justify-between border-t border-border-light pt-4 text-xs font-semibold text-text-on-light transition-colors group-hover:text-accent">
                  <span>Đọc bài viết</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
