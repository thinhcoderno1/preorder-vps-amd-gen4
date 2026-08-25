export interface PressArticle {
  id: string;
  source: string;
  sourceType: "national-news" | "tech-portal" | "business";
  title: string;
  quote: string;
  url: string;
  date: string;
}

export const PRESS_ARTICLES: PressArticle[] = [
  {
    id: "press-dantri",
    source: "Báo Dân Trí",
    sourceType: "national-news",
    title: "InterData ra mắt gói Cloud Server Network Port 10Gbps tại Việt Nam",
    quote: "Bước tiến đột phá nâng tầm hạ tầng đám mây Việt Nam với tốc độ mạng vượt trội và phần cứng thế hệ mới.",
    url: "https://dantri.com.vn/suc-manh-so/interdata-ra-mat-goi-cloud-server-network-port-10gbps-tai-viet-nam-20221123162831826.htm",
    date: "23/11/2022",
  },
  {
    id: "press-vietnamnet",
    source: "Báo VietNamNet",
    sourceType: "national-news",
    title: "InterData hợp tác VNPT khai thác hạ tầng Datacenter và các dịch vụ thế mạnh",
    quote: "Cái bắt tay chiến lược mở rộng năng lực cung cấp hạ tầng máy chủ chuẩn Tier 3 quy mô lớn trên toàn quốc.",
    url: "https://vietnamnet.vn/interdata-hop-tac-vnpt-khai-thac-ha-tang-datacenter-va-cac-dich-vu-the-manh-2301215.html",
    date: "12/07/2024",
  },
  {
    id: "press-24h",
    source: "Báo 24h",
    sourceType: "national-news",
    title: "InterData và EZTech ký kết thỏa thuận hợp tác chiến lược cung cấp hạ tầng Datacenter",
    quote: "Cung cấp giải pháp máy chủ chuyên dụng, tối ưu chi phí và nâng cao độ ổn định cho doanh nghiệp công nghệ.",
    url: "https://www.24h.com.vn/doanh-nghiep/interdata-va-eztech-ky-ket-thoa-thuan-hop-tac-chien-luoc-cung-cap-giai-phap-ha-tang-datacenter-c849a1569291.html",
    date: "18/05/2024",
  },
  {
    id: "press-vtc",
    source: "Báo VTC News",
    sourceType: "national-news",
    title: "InterData hợp tác cùng EZTech phát triển hạ tầng server cloud GPU",
    quote: "Đón đầu làn sóng trí tuệ nhân tạo (AI) với hệ thống máy chủ tính toán hiệu năng cao GPU và CPU AMD.",
    url: "https://vtcnews.vn/interdata-hop-tac-cung-eztech-phat-trien-ha-tang-server-cloud-gpu-ar872150.html",
    date: "20/05/2024",
  },
  {
    id: "press-toquoc",
    source: "Báo Tổ Quốc",
    sourceType: "tech-portal",
    title: "InterData tặng miễn phí lưu trữ web NVMe dung lượng 6GB, tốc độ mạng 1Gbps",
    quote: "Chương trình hỗ trợ cộng đồng công nghệ tiếp cận công nghệ lưu trữ SSD NVMe siêu tốc và port mạng 1Gbps.",
    url: "https://ttvn.toquoc.vn/interdata-tang-mien-phi-luu-tru-web-nvme-dung-luong-6gb-toc-do-mang-1gbps-2023022311353656.htm",
    date: "23/02/2023",
  },
  {
    id: "press-lamdong",
    source: "Báo Lâm Đồng",
    sourceType: "national-news",
    title: "Lễ ký kết MOU giữa InterData và Trường Đại học Yersin Đà Lạt",
    quote: "Đào tạo nguồn nhân lực công nghệ số và tài trợ hạ tầng Cloud Server cho sinh viên nghiên cứu khoa học.",
    url: "https://baolamdong.vn/thong-tin-can-biet/202405/le-ky-ket-mou-giua-interdata-va-truong-dai-hoc-yersin-da-lat-b180e1a/",
    date: "15/05/2024",
  },
  {
    id: "press-vietnamvn",
    source: "Cổng TT Vietnam.vn",
    sourceType: "national-news",
    title: "InterData đẩy mạnh phát triển hạ tầng số tiêu chuẩn quốc tế",
    quote: "Tăng cường đầu tư trang thiết bị máy chủ CPU thế hệ mới phục vụ chuyển đổi số doanh nghiệp Việt.",
    url: "https://www.vietnam.vn/interdata-hop-tac-vnpt-khai-thac-ha-tang-datacenter-va-cac-dich-vu-the-manh/",
    date: "14/07/2024",
  },
];
