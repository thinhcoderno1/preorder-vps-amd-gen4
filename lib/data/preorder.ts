export interface PreOrderBenefit {
  id: string;
  iconName: "BadgePercent" | "Rocket" | "ArrowRightLeft" | "Server";
  title: string;
  subtitle: string;
  description: string;
}

export const PREORDER_BENEFITS: PreOrderBenefit[] = [
  {
    id: "pre-discount",
    iconName: "BadgePercent",
    title: "Mức Giá Tiết Kiệm — Ưu Đãi Giảm 30%",
    subtitle: "Áp dụng trọn đời chu kỳ sử dụng",
    description:
      "Khách hàng đăng ký trong giai đoạn Pre-order sẽ nhận mức giá đặc quyền giảm 30% và được giữ nguyên mức ưu đãi này trong suốt các kỳ gia hạn tiếp theo.",
  },
  {
    id: "pre-priority",
    iconName: "Rocket",
    title: "Ưu Tiên Cấp Máy Đầu Tiên",
    subtitle: "Kích hoạt ngay khi mở bán chính thức",
    description:
      "Hệ thống sẽ ưu tiên phân bổ tài nguyên và khởi tạo máy chủ cho danh sách khách hàng Pre-order trước, đảm bảo bạn được trải nghiệm sớm nhất không phải chờ đợi.",
  },
  {
    id: "pre-migration",
    iconName: "ArrowRightLeft",
    title: "Hỗ Trợ Di Chuyển Dữ Liệu Miễn Phí",
    subtitle: "Chuyển từ nhà cung cấp khác sang 0đ",
    description:
      "Đội ngũ chuyên viên kỹ thuật InterData sẽ trực tiếp hỗ trợ backup, chuyển dữ liệu và cấu hình domain/SSL từ server cũ sang VPS AMD Gen 4 mới hoàn toàn miễn phí.",
  },
  {
    id: "pre-backup",
    iconName: "Server",
    title: "Tặng Gói Backup Tự Động & Giám Sát",
    subtitle: "Gia tăng an toàn cho hệ thống",
    description:
      "Tích hợp sẵn tính năng tự động sao lưu dữ liệu định kỳ cùng hệ thống giám sát cảnh báo tài nguyên thời gian thực giúp bạn hoàn toàn an tâm vận hành.",
  },
];

export interface TimelineMilestone {
  phase: string;
  time: string;
  title: string;
  description: string;
  status: "active" | "upcoming" | "completed";
}

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    phase: "Giai Đoạn 1",
    time: "Hiện Tại",
    title: "Mở Cổng Đăng Ký Pre-Order",
    description:
      "Chính thức nhận đăng ký giữ chỗ cấu hình VPS AMD Gen 4. Khách hàng nhận ngay ưu đãi 30% và quà tặng dịch vụ hỗ trợ chuyển dữ liệu.",
    status: "active",
  },
  {
    phase: "Giai Đoạn 2",
    time: "Cuối Tháng 09",
    title: "Kiểm Thử & Đóng Cụm Máy Chủ Tại Datacenter",
    description:
      "Lắp đặt hoàn tất cụm máy chủ AMD EPYC Genoa/Bergamo tại Datacenter Tier 3, kiểm tra chịu tải 100% stress test và tích hợp hệ thống mạng 1Gbps.",
    status: "upcoming",
  },
  {
    phase: "Giai Đoạn 3",
    time: "Tháng 10",
    title: "Bàn Giao & Mở Bán Chính Thức",
    description:
      "Kích hoạt tự động và bàn giao thông tin đăng nhập VPS cho toàn bộ khách hàng đã đăng ký Pre-order. Chính thức mở bán thương mại toàn diện.",
    status: "upcoming",
  },
];
