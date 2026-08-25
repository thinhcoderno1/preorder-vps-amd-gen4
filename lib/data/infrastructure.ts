export interface InfrastructureCard {
  id: string;
  iconName: "Cpu" | "HardDrive" | "Zap" | "Network" | "Globe" | "Building2";
  title: string;
  subtitle: string;
  description: string;
  specsHighlight: string;
}

export const INFRASTRUCTURE_CARDS: InfrastructureCard[] = [
  {
    id: "infra-cpu",
    iconName: "Cpu",
    title: "AMD EPYC Gen 4",
    subtitle: "Vi xử lý máy chủ đỉnh cao",
    description:
      "Trang bị CPU kiến trúc Zen 4 thế hệ thứ 4 với xung nhịp turbo cao, mang đến năng lực tính toán vượt trội cho các ứng dụng nặng và cơ sở dữ liệu lớn.",
    specsHighlight: "Zen 4 5nm · Xung nhịp tới 3.7GHz",
  },
  {
    id: "infra-storage",
    iconName: "HardDrive",
    title: "SSD NVMe U.2 Gen 4",
    subtitle: "Ổ cứng Enterprise chuyên dụng",
    description:
      "Tốc độ đọc ghi tuần tự đạt hơn 6.500 MB/s cùng hàng trăm nghìn IOPS, xóa bỏ hoàn toàn hiện tượng nghẽn I/O khi lưu trữ và truy vấn khối lượng lớn.",
    specsHighlight: "Tốc độ đọc/ghi > 6500 MB/s",
  },
  {
    id: "infra-ram",
    iconName: "Zap",
    title: "RAM DDR5 Chuẩn Mới",
    subtitle: "Băng thông bộ nhớ đột phá",
    description:
      "Bộ nhớ RAM DDR5 ECC thế hệ mới nâng cao băng thông lên đến 50%, đồng thời tích hợp khả năng tự sửa lỗi phần cứng giúp hệ thống duy trì uptime tối đa.",
    specsHighlight: "Bus 4800MHz · Hỗ trợ On-die ECC",
  },
  {
    id: "infra-network",
    iconName: "Network",
    title: "Tốc Độ Cổng Mạng ~1Gbps",
    subtitle: "Đường truyền trong nước siêu tốc",
    description:
      "Mỗi máy chủ VPS được kết nối vào hạ tầng mạng tốc độ cao với port ~1Gbps không giới hạn băng thông, tải trang mượt mà ngay cả khi lưu lượng tăng đột biến.",
    specsHighlight: "Port 1Gbps · Băng thông không giới hạn",
  },
  {
    id: "infra-ip",
    iconName: "Globe",
    title: "IPv4 Độc Lập Riêng Biệt",
    subtitle: "Địa chỉ IP sạch & tin cậy",
    description:
      "Cung cấp địa chỉ IPv4 tĩnh chuyên dụng cho từng VPS, không chia sẻ với người dùng khác, bảo đảm độ uy tín khi gửi email và tối ưu điểm số SEO.",
    specsHighlight: "01 Static IPv4 · Hỗ trợ dải IPv6",
  },
  {
    id: "infra-dc",
    iconName: "Building2",
    title: "Datacenter Việt Nam",
    subtitle: "Chuẩn Quốc Tế Tier 3",
    description:
      "Hệ thống máy chủ được đặt trực tiếp tại các trung tâm dữ liệu hàng đầu Việt Nam như Viettel IDC, FPT Telecom, VNPT với nguồn điện N+1 và điều hòa tiêu chuẩn.",
    specsHighlight: "Tier 3 Standard · Độ trễ < 5ms nội địa",
  },
];
