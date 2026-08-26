export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  originalPrice: number;
  preorderPrice: number;
  discountPercent: number;
  popular?: boolean;
  specs: {
    cpu: string;
    ram: string;
    storage: string;
    bandwidth: string;
    ip: string;
    backup: string;
    port: string;
    os: string;
  };
  highlights: string[];
  ctaUrl: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "amd-gen4-01",
    name: "VPS AMD GEN 4 - 01",
    tagline: "Khởi tạo nền tảng vững chắc cho website, blog hoặc ứng dụng microservice",
    originalPrice: 220000,
    preorderPrice: 154000,
    discountPercent: 30,
    popular: false,
    specs: {
      cpu: "1 Core AMD EPYC Gen 4 (Zen 4)",
      ram: "2 GB DDR5 4800MHz ECC",
      storage: "35 GB SSD NVMe U.2 Enterprise",
      bandwidth: "Không giới hạn lưu lượng",
      ip: "01 IPv4 Riêng (Hỗ trợ IPv6)",
      backup: "Tự động sao lưu hàng tuần",
      port: "Port mạng 1Gbps trong nước",
      os: "Linux (Ubuntu / Debian / AlmaLinux)",
    },
    highlights: [
      "Kiến trúc AMD Zen 4 tiến trình 5nm",
      "Chuẩn RAM DDR5 băng thông cực cao",
      "Ổ cứng Enterprise NVMe U.2 Gen 4",
      "Toàn quyền quản trị Root Access",
    ],
    ctaUrl: "https://support.interdata.vn/register.php?plan=amd-gen4-01",
  },
  {
    id: "amd-gen4-02",
    name: "VPS AMD GEN 4 - 02",
    tagline: "Cấu hình cân bằng tối ưu cho website thương mại điện tử, agency và API backend",
    originalPrice: 420000,
    preorderPrice: 294000,
    discountPercent: 30,
    popular: true,
    specs: {
      cpu: "2 Cores AMD EPYC Gen 4 (Zen 4)",
      ram: "4 GB DDR5 4800MHz ECC",
      storage: "70 GB SSD NVMe U.2 Enterprise",
      bandwidth: "Không giới hạn lưu lượng",
      ip: "01 IPv4 Riêng (Hỗ trợ IPv6)",
      backup: "Tự động sao lưu hàng tuần",
      port: "Port mạng 1Gbps trong nước",
      os: "Linux (Ubuntu / Debian / AlmaLinux)",
    },
    highlights: [
      "Xử lý mượt mà tác vụ đa luồng đồng thời",
      "Tối ưu tốc độ phản hồi TTFB dưới 50ms",
      "Bảo vệ chống tấn công Anti DDoS tầng L3/L4/L7",
      "Hỗ trợ kỹ thuật 24/7 qua Ticket & Hotline",
    ],
    ctaUrl: "https://support.interdata.vn/register.php?plan=amd-gen4-02",
  },
  {
    id: "amd-gen4-03",
    name: "VPS AMD GEN 4 - 03",
    tagline: "Sức mạnh vượt trội cho cơ sở dữ liệu lớn, web traffic cao và môi trường staging",
    originalPrice: 800000,
    preorderPrice: 560000,
    discountPercent: 30,
    popular: false,
    specs: {
      cpu: "4 Cores AMD EPYC Gen 4 (Zen 4)",
      ram: "8 GB DDR5 4800MHz ECC",
      storage: "140 GB SSD NVMe U.2 Enterprise",
      bandwidth: "Không giới hạn lưu lượng",
      ip: "01 IPv4 Riêng (Hỗ trợ IPv6)",
      backup: "Tự động sao lưu hàng tuần",
      port: "Port mạng 1Gbps trong nước",
      os: "Linux (Ubuntu / Debian / AlmaLinux)",
    },
    highlights: [
      "Bộ nhớ RAM DDR5 dung lượng lớn 8GB",
      "I/O SSD NVMe U.2 đọc ghi vượt mốc 6000MB/s",
      "Độ trễ thấp tại Datacenter Tier 3 Việt Nam",
      "Bàn giao nhanh chóng, kích hoạt tự động",
    ],
    ctaUrl: "https://support.interdata.vn/register.php?plan=amd-gen4-03",
  },
  {
    id: "amd-gen4-04",
    name: "VPS AMD GEN 4 - 04",
    tagline: "Hiệu năng cấp doanh nghiệp cho hệ thống ERP, CRM, dữ liệu AI & xử lý thời gian thực",
    originalPrice: 1500000,
    preorderPrice: 1050000,
    discountPercent: 30,
    popular: false,
    specs: {
      cpu: "8 Cores AMD EPYC Gen 4 (Zen 4)",
      ram: "16 GB DDR5 4800MHz ECC",
      storage: "280 GB SSD NVMe U.2 Enterprise",
      bandwidth: "Không giới hạn lưu lượng",
      ip: "01 IPv4 Riêng (Hỗ trợ IPv6)",
      backup: "Tự động sao lưu hàng tuần",
      port: "Port mạng 1Gbps trong nước",
      os: "Linux (Ubuntu / Debian / AlmaLinux)",
    },
    highlights: [
      "Sức mạnh 8 Cores Zen 4 đa luồng thực thụ",
      "Không gian lưu trữ 280GB NVMe tốc độ cao",
      "SLA cam kết Uptime 99.9% có đền bù",
      "Ưu tiên hỗ trợ riêng từ kỹ sư hệ thống InterData",
    ],
    ctaUrl: "https://support.interdata.vn/register.php?plan=amd-gen4-04",
  },
];
