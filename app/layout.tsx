import type { Metadata } from "next";
import { Inter, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  variable: "--font-be-vietnam",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Pre-Order VPS AMD Gen 4 (Zen 4) — Giảm 30% Trọn Đời | InterData",
  description:
    "Đăng ký Pre-order VPS AMD Gen 4 (AMD EPYC 9004) tại InterData. Hiệu năng Zen 4 5nm bứt phá, RAM DDR5 12 kênh, SSD NVMe U.2 Enterprise, cổng mạng 1Gbps, Datacenter Tier 3 Việt Nam. Ưu đãi 30% trọn đời và hỗ trợ chuyển dữ liệu 0đ.",
  keywords: [
    "VPS AMD Gen 4",
    "Pre-order VPS AMD",
    "AMD EPYC Gen 4 DDR5",
    "VPS NVMe U.2",
    "Thuê VPS AMD",
    "Cloud Server AMD",
    "InterData",
    "Zen 4 VPS",
  ],
  authors: [{ name: "InterData", url: "https://interdata.vn" }],
  creator: "InterData",
  publisher: "CÔNG TY CỔ PHẦN INTER GROUP",
  metadataBase: new URL("https://interdata.vn"),
  alternates: {
    canonical: "https://interdata.vn/pre-order-vps-amd-gen4/",
  },
  icons: {
    icon: "https://interdata.vn/assets/favicon.ico",
    shortcut: "https://interdata.vn/assets/favicon.ico",
    apple: "https://interdata.vn/assets/favicon.ico",
  },
  openGraph: {
    title: "Pre-Order VPS AMD Gen 4 (Zen 4) — Giảm 30% Trọn Đời | InterData",
    description:
      "Trải nghiệm sức mạnh đột phá của vi xử lý AMD EPYC Gen 4 kết hợp RAM DDR5 và SSD NVMe U.2 tại InterData. Đăng ký sớm nhận ưu đãi giảm 30% vĩnh viễn.",
    url: "https://interdata.vn/pre-order-vps-amd-gen4/",
    siteName: "InterData",
    locale: "vi_VN",
    type: "website",
    images: [
      {
        url: "https://www.amd.com/content/dam/amd/en/images/products/data-centers/2648492-epyc-4004-teaser.jpg",
        width: 1200,
        height: 630,
        alt: "Pre-order VPS AMD EPYC Gen 4 InterData",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pre-Order VPS AMD Gen 4 (Zen 4) — Giảm 30% Trọn Đời | InterData",
    description:
      "Máy chủ ảo VPS AMD EPYC Gen 4 Zen 4 5nm, RAM DDR5, SSD NVMe U.2 Gen 4 tốc độ cao tại Datacenter Việt Nam.",
    images: [
      "https://www.amd.com/content/dam/amd/en/images/products/data-centers/2648492-epyc-4004-teaser.jpg",
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${inter.variable} ${beVietnamPro.variable}`}>
      <body className="bg-ink text-text-on-dark min-h-screen antialiased flex flex-col">
        {children}
      </body>
    </html>
  );
}
