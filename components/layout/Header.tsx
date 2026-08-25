"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { MAIN_NAV_ITEMS, TOPBAR_LINKS } from "@/lib/data/navigation";
import { ChevronDown, Menu, X, Phone, User, UserPlus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileSubmenu = (label: string) => {
    setMobileExpanded((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-ink border-b border-border-dark transition-all duration-200">
      {/* Thin Topbar */}
      <div className="hidden lg:block border-b border-border-dark/60 bg-black/40 text-xs text-text-on-dark-muted">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 h-8 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-white/80">
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              <span>Chương trình Pre-Order VPS AMD Gen 4: Giảm 30% vĩnh viễn</span>
            </span>
            <a
              href={`tel:${TOPBAR_LINKS.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-accent" />
              <span>Hotline: {TOPBAR_LINKS.phone}</span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={TOPBAR_LINKS.register}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <UserPlus className="w-3.5 h-3.5 text-accent" />
              <span>Đăng ký</span>
            </a>
            <span className="text-white/20">|</span>
            <a
              href={TOPBAR_LINKS.login}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <User className="w-3.5 h-3.5" />
              <span>Đăng nhập</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div
          className={`flex items-center justify-between transition-all duration-200 ${
            isScrolled ? "h-16" : "h-20"
          }`}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 relative z-10 shrink-0">
            <div className="relative h-9 w-40 sm:h-10 sm:w-48">
              <Image
                src="https://interdata.vn/thue-vps/LogoNewSlogan-09.png"
                alt="InterData - Nhà cung cấp giải pháp máy chủ và Cloud VPS hàng đầu Việt Nam"
                fill
                className="object-contain object-left"
                priority
                sizes="(max-width: 768px) 160px, 192px"
              />
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1">
            {MAIN_NAV_ITEMS.map((item) => {
              const hasChildren = item.children && item.children.length > 0;

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => hasChildren && setActiveDropdown(item.label)}
                  onMouseLeave={() => hasChildren && setActiveDropdown(null)}
                >
                  {hasChildren ? (
                    <button
                      type="button"
                      className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-sm transition-colors ${
                        activeDropdown === item.label
                          ? "text-white bg-surface-2"
                          : "text-text-on-dark-muted hover:text-white hover:bg-surface-2/60"
                      }`}
                      aria-expanded={activeDropdown === item.label}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          activeDropdown === item.label ? "rotate-180 text-accent" : "opacity-60"
                        }`}
                      />
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      className="px-3 py-2 text-sm font-medium text-text-on-dark-muted hover:text-white hover:bg-surface-2/60 rounded-sm transition-colors block"
                    >
                      {item.label}
                    </a>
                  )}

                  {/* Dropdown Menu */}
                  {hasChildren && activeDropdown === item.label && (
                    <div className="absolute top-full left-0 pt-2 z-50 w-72 animate-fade-in-up">
                      <div className="bg-surface-2 border border-border-dark rounded-md p-2 shadow-2xl backdrop-blur-xl">
                        {item.children?.map((subItem) => (
                          <a
                            key={subItem.label}
                            href={subItem.href}
                            className="block p-2.5 rounded-sm hover:bg-surface-3 transition-colors group"
                          >
                            <div className="text-sm font-medium text-white group-hover:text-accent transition-colors flex items-center justify-between">
                              <span>{subItem.label}</span>
                            </div>
                            {subItem.description && (
                              <p className="text-xs text-text-on-dark-muted mt-0.5 line-clamp-1">
                                {subItem.description}
                              </p>
                            )}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              href="#pricing"
              variant="primary"
              size="sm"
              className="gap-2"
            >
              <span>Pre-order ngay</span>
            </Button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center gap-2">
            <Button
              href="#pricing"
              variant="primary"
              size="sm"
              className="text-xs px-3 py-1.5"
            >
              Pre-order
            </Button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-text-on-dark hover:text-accent hover:bg-surface-2 rounded-sm transition-colors"
              aria-label={mobileMenuOpen ? "Đóng menu" : "Mở menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[65px] bottom-0 bg-ink/95 border-t border-border-dark backdrop-blur-xl z-40 overflow-y-auto px-6 py-6 flex flex-col justify-between">
          <div className="space-y-3">
            {MAIN_NAV_ITEMS.map((item) => {
              const hasChildren = item.children && item.children.length > 0;
              const isExpanded = !!mobileExpanded[item.label];

              return (
                <div key={item.label} className="border-b border-border-dark/50 pb-2">
                  {hasChildren ? (
                    <div>
                      <button
                        type="button"
                        onClick={() => toggleMobileSubmenu(item.label)}
                        className="w-full flex items-center justify-between py-2 text-base font-semibold text-white"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isExpanded ? "rotate-180 text-accent" : ""
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="pl-4 space-y-2 mt-1 pb-2">
                          {item.children?.map((subItem) => (
                            <a
                              key={subItem.label}
                              href={subItem.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="block py-1.5 text-sm text-text-on-dark-muted hover:text-white"
                            >
                              <div className="font-medium text-white">{subItem.label}</div>
                              {subItem.description && (
                                <div className="text-xs text-text-on-dark-muted">{subItem.description}</div>
                              )}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <a
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-2 text-base font-semibold text-white hover:text-accent"
                    >
                      {item.label}
                    </a>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-6 border-t border-border-dark space-y-3 mt-6">
            <div className="flex items-center justify-around text-xs text-text-on-dark-muted">
              <a
                href={TOPBAR_LINKS.register}
                className="flex items-center gap-1 text-white hover:text-accent"
                target="_blank"
                rel="noopener noreferrer"
              >
                <UserPlus className="w-4 h-4 text-accent" />
                <span>Đăng ký tài khoản</span>
              </a>
              <span>•</span>
              <a
                href={TOPBAR_LINKS.login}
                className="flex items-center gap-1 text-white hover:text-accent"
                target="_blank"
                rel="noopener noreferrer"
              >
                <User className="w-4 h-4" />
                <span>Đăng nhập</span>
              </a>
            </div>

            <Button
              href="#pricing"
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() => setMobileMenuOpen(false)}
            >
              Đăng ký Pre-order VPS AMD Gen 4
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
