import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FOOTER_COLUMNS } from "@/lib/data/navigation";
import { MapPin, Phone, Mail, Building, FileText, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black text-text-on-dark border-t border-border-dark pt-16 pb-12">
      <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-8">
        {/* 5 Columns Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-[minmax(300px,1.25fr)_minmax(160px,0.75fr)_minmax(170px,0.75fr)_minmax(290px,1.25fr)_minmax(310px,1.35fr)] gap-x-10 gap-y-12 2xl:gap-x-8 pb-12 border-b border-border-dark/80 [&>*]:min-w-0 2xl:whitespace-nowrap">
          {/* Column 1: Company Info */}
          <div className="lg:col-span-1 space-y-4">
            <Link href="/" className="inline-block relative h-9 w-44">
              <Image
                src="https://interdata.vn/thue-vps/LogoNewSlogan-09.png"
                alt="InterData Logo - Hosting & Cloud Server Provider"
                fill
                className="object-contain object-left"
                sizes="176px"
              />
            </Link>

            <div className="text-sm leading-6 text-text-on-dark-muted space-y-3 pt-2">
              <p className="text-[15px] leading-6 font-semibold text-white uppercase tracking-wide">
                {FOOTER_COLUMNS.col1.companyName}
              </p>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <a
                  href={FOOTER_COLUMNS.col1.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {FOOTER_COLUMNS.col1.address}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <FileText className="w-3.5 h-3.5 text-accent shrink-0" />
                <span>MST: {FOOTER_COLUMNS.col1.taxCode}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-accent shrink-0" />
                <a
                  href={`tel:${FOOTER_COLUMNS.col1.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white transition-colors"
                >
                  Hotline: {FOOTER_COLUMNS.col1.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-accent shrink-0" />
                <a
                  href={`mailto:${FOOTER_COLUMNS.col1.email}`}
                  className="hover:text-white transition-colors"
                >
                  {FOOTER_COLUMNS.col1.email}
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Dịch vụ */}
          <div>
            <h3 className="text-[15px] leading-5 font-semibold text-white uppercase tracking-wider mb-5 border-l-2 border-accent pl-3">
              {FOOTER_COLUMNS.col2.title}
            </h3>
            <ul className="space-y-3 text-sm leading-5 text-text-on-dark-muted">
              {FOOTER_COLUMNS.col2.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors inline-flex items-start gap-1.5 group"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-accent" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Thông tin thêm */}
          <div>
            <h3 className="text-[15px] leading-5 font-semibold text-white uppercase tracking-wider mb-5 border-l-2 border-accent pl-3">
              {FOOTER_COLUMNS.col3.title}
            </h3>
            <ul className="space-y-3 text-sm leading-5 text-text-on-dark-muted">
              {FOOTER_COLUMNS.col3.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors inline-flex items-start gap-1.5 group"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-accent" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Quy định và Chính sách */}
          <div>
            <h3 className="text-[15px] leading-5 font-semibold text-white uppercase tracking-wider mb-5 border-l-2 border-accent pl-3">
              {FOOTER_COLUMNS.col4.title}
            </h3>
            <ul className="space-y-3 text-sm leading-5 text-text-on-dark-muted">
              {FOOTER_COLUMNS.col4.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors inline-flex items-start gap-1.5 group"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-accent" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Câu hỏi thường gặp */}
          <div>
            <h3 className="text-[15px] leading-5 font-semibold text-white uppercase tracking-wider mb-5 border-l-2 border-accent pl-3">
              {FOOTER_COLUMNS.col5.title}
            </h3>
            <ul className="space-y-3 text-sm leading-5 text-text-on-dark-muted">
              {FOOTER_COLUMNS.col5.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors inline-flex items-start gap-1.5 group"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-accent" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col 2xl:flex-row items-center 2xl:items-start justify-between text-[13px] leading-5 text-text-on-dark-muted gap-4 text-center 2xl:text-left 2xl:whitespace-nowrap">
          <p>© {new Date().getFullYear()} CÔNG TY CỔ PHẦN INTER GROUP</p>
          {/* <div className="flex items-center gap-6">
            <span className="text-white/60">Hạ tầng máy chủ AMD EPYC Gen 4 & RAM DDR5</span>
            <span className="text-accent font-medium">Uptime SLA 99.9%</span>
          </div> */}
        </div>
      </div>
    </footer>
  );
}
