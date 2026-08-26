import { PhoneCall } from "lucide-react";

const contactItemClass =
  "flex h-12 w-12 items-center justify-center rounded-md border text-white shadow-lg transition-colors duration-200 sm:h-14 sm:w-14";

export function FloatingContact() {
  return (
    <aside
      className="fixed bottom-4 right-3 z-40 flex flex-col gap-2 sm:bottom-6 sm:right-4 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2"
      aria-label="Liên hệ nhanh với InterData"
    >
      <a
        href="https://zalo.me/2009180325727970604"
        target="_blank"
        rel="nofollow noopener noreferrer"
        className={`${contactItemClass} border-border-dark bg-surface-2 hover:border-accent hover:bg-surface-3`}
        aria-label="Liên hệ InterData qua Zalo OA"
        title="Zalo OA"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center sm:h-14 sm:w-14">
          <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#0068ff] text-[10px] font-extrabold tracking-[-0.04em] text-white">
            Zalo
          </span>
        </span>
      </a>

      <a
        href="https://www.facebook.com/interdata.com.vn"
        target="_blank"
        rel="nofollow noopener noreferrer"
        className={`${contactItemClass} border-border-dark bg-surface-2 hover:border-accent hover:bg-surface-3`}
        aria-label="Liên hệ InterData qua Facebook"
        title="Facebook"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center sm:h-14 sm:w-14">
          <svg
            viewBox="0 0 24 24"
            className="h-8 w-8 fill-[#1877f2]"
            aria-hidden="true"
          >
            <path d="M13.6 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v1.9H7.4V13h2.8v8h3.4Z" />
          </svg>
        </span>
      </a>

      <a
        href="tel:1900636822"
        className={`${contactItemClass} border-accent bg-accent hover:border-accent-hover hover:bg-accent-hover`}
        aria-label="Gọi Hotline InterData 1900 636 822"
        title="Hotline 1900 636 822"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center sm:h-14 sm:w-14">
          <PhoneCall className="h-6 w-6" aria-hidden="true" />
        </span>
      </a>
    </aside>
  );
}
