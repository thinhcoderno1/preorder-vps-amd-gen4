import Image from "next/image";
import { CUSTOMER_FEEDBACKS } from "@/lib/data/feedbacks";
import { Badge } from "@/components/ui/Badge";
import { MessageSquareQuote, Star } from "lucide-react";

export function FeedbackSection() {
  const feedbacksLoop = [...CUSTOMER_FEEDBACKS, ...CUSTOMER_FEEDBACKS];

  return (
    <section className="overflow-hidden border-b border-border-light bg-paper py-20 text-text-on-light lg:py-24">
      <div className="mx-auto mb-12 max-w-[1200px] px-6 lg:px-8">
        <div className="mx-auto max-w-4xl space-y-3 text-center">
          <Badge variant="accent">
            <MessageSquareQuote className="h-3.5 w-3.5" />
            <span>ĐÁNH GIÁ THỰC TẾ</span>
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-text-on-light sm:text-4xl">
            Khách hàng nói gì về InterData?
          </h2>
          <p className="text-base text-text-on-light-muted sm:text-lg">
            Trải nghiệm thực tế từ doanh nghiệp, agency và đội ngũ đang vận hành
            website trên hạ tầng InterData.
          </p>
        </div>
      </div>

      <div
        className="marquee-container relative w-full overflow-hidden py-4"
        aria-label="Đánh giá của khách hàng"
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-paper to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-paper to-transparent sm:w-24" />

        <div className="marquee-track flex w-max animate-marquee gap-6">
          {feedbacksLoop.map((feedback, index) => (
            <article
              key={`${feedback.id}-${index}`}
              className="flex min-h-[390px] w-[340px] shrink-0 snap-start flex-col rounded-md border border-border-light bg-white p-6 shadow-card-light sm:w-[390px]"
            >
              <div className="mb-5 flex items-center justify-between gap-4">
                <div className="flex h-14 w-[124px] items-center justify-center rounded-sm border border-border-light bg-white px-3 py-2">
                  <Image
                    src={feedback.logo}
                    alt={`Logo ${feedback.company}`}
                    width={110}
                    height={38}
                    className="max-h-9 w-auto max-w-full object-contain"
                  />
                </div>
                <div
                  className="flex items-center gap-1 text-amber-500"
                  aria-label={`${feedback.rating} trên 5 sao`}
                >
                  {Array.from({ length: feedback.rating }).map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      className="h-4 w-4 fill-amber-500"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>

              <details className="group mb-5">
                <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <p className="min-h-[164px] text-sm leading-relaxed text-text-on-light line-clamp-6 group-open:min-h-0 group-open:line-clamp-none">
                    &ldquo;{feedback.content}&rdquo;
                  </p>
                  <span
                    className="feedback-toggle mt-3 inline-flex text-xs font-bold text-accent"
                    aria-hidden="true"
                  />
                </summary>
              </details>

              <footer className="mt-auto border-t border-border-light pt-4">
                <h3 className="text-sm font-bold tracking-tight text-text-on-light">
                  {feedback.author}
                </h3>
                <p className="mt-1 text-xs font-semibold leading-relaxed text-accent">
                  {feedback.company}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
