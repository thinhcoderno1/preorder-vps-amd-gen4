export interface BenefitItem {
  id: string;
  iconName: "ShieldCheck" | "Activity" | "Terminal" | "Headphones" | "Sliders" | "TrendingUp";
  title: string;
  subtitle: string;
  description: string;
}

export const GENERAL_BENEFITS: BenefitItem[] = [
  {
    id: "benefit-stability",
    iconName: "Activity",
    title: "Ổn Định 24/7",
    subtitle: "Cam kết Uptime 99.9%",
    description:
      "Hạ tầng phần cứng máy chủ đồng bộ nguyên chiếc cùng nguồn điện dự phòng N+1 tại Datacenter tiêu chuẩn, đảm bảo website và ứng dụng của bạn luôn trực tuyến thông suốt.",
  },
  {
    id: "benefit-antiddos",
    iconName: "ShieldCheck",
    title: "Hệ Thống Anti DDoS",
    subtitle: "Bảo vệ tầng mạng L3/L4/L7",
    description:
      "Hệ thống tường lửa thông minh tự động nhận diện và cô lập các cuộc tấn công từ chối dịch vụ (DDoS) chỉ trong vài giây, giữ cho dịch vụ luôn an toàn và không bị gián đoạn.",
  },
  {
    id: "benefit-root",
    iconName: "Terminal",
    title: "Full Root Access",
    subtitle: "Toàn quyền quản trị máy chủ",
    description:
      "Bạn được trao quyền Root / Administrator cao nhất, tự do cài đặt bất kỳ phần mềm, thư viện runtime (Node.js, Python, Docker, Go) hoặc tùy biến cấu hình hệ điều hành theo nhu cầu.",
  },
  {
    id: "benefit-support",
    iconName: "Headphones",
    title: "Support 24/7/365",
    subtitle: "Kỹ sư chuyên nghiệp túc trực",
    description:
      "Đội ngũ kỹ thuật giàu kinh nghiệm sẵn sàng hỗ trợ bạn bất kể ngày đêm, ngày lễ qua hệ thống Ticket, Hotline và Livechat với thời gian phản hồi trung bình chỉ dưới 15 phút.",
  },
  {
    id: "benefit-portal",
    iconName: "Sliders",
    title: "Giao Diện Quản Trị Trực Quan",
    subtitle: "Portal quản trị hiện đại",
    description:
      "Chủ động thực hiện các thao tác khởi động lại (Reboot), cài lại hệ điều hành (Rebuild OS), sao lưu nhanh (Snapshot) và truy cập VNC Console trực tiếp chỉ với một cú nhấp chuột.",
  },
  {
    id: "benefit-upgrade",
    iconName: "TrendingUp",
    title: "Nâng Cấp Dễ Dàng",
    subtitle: "Mở rộng tài nguyên tức thì",
    description:
      "Khi quy mô kinh doanh phát triển, bạn có thể dễ dàng nâng cấp thêm vCPU, RAM DDR5 hoặc dung lượng ổ cứng NVMe bất kỳ lúc nào mà không làm gián đoạn dữ liệu hiện có.",
  },
];
