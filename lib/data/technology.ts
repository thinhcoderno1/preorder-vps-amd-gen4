export interface TechnologyItem {
  id: string;
  badge: string;
  title: string;
  summary: string;
  metrics: { label: string; value: string }[];
  bulletPoints: string[];
  imageSrc: string;
  imageAlt: string;
  imageOnRight: boolean;
}

export const TECHNOLOGY_ITEMS: TechnologyItem[] = [
  {
    id: "tech-performance",
    badge: "01 · HIỆU NĂNG & KIẾN TRÚC",
    title: "Kiến trúc Zen 4 tiến trình 5nm đột phá - Tăng 14% IPC",
    summary:
      "Dòng vi xử lý AMD EPYC Gen 4 thiết lập chuẩn mực mới về sức mạnh tính toán đám mây. Sở hữu vi kiến trúc Zen 4 tiên tiến sản xuất trên tiến trình 5nm, mang lại hiệu suất đơn nhân lẫn đa nhân vượt trội cho mọi workload nặng.",
    metrics: [
      { label: "Tăng trưởng IPC", value: "+14%" },
      { label: "Nhân / Luồng tối đa", value: "96C / 192T" },
      { label: "Tiến trình chế tạo", value: "5nm FinFET" },
    ],
    bulletPoints: [
      "Hiệu năng mỗi nhân tăng đáng kể, rút ngắn thời gian xử lý cơ sở dữ liệu và compile code.",
      "Tối ưu tỷ lệ hiệu suất trên điện năng tiêu thụ (Performance-per-Watt), đảm bảo máy chủ vận hành mát mẻ và bền bỉ.",
      "Tập lệnh mở rộng AVX-512 tăng tốc độ xử lý các tác vụ AI, mã hóa video và machine learning.",
    ],
    imageSrc:
      "https://www.amd.com/content/dam/amd/en/images/products/data-centers/2648492-epyc-4004-servers.jpg",
    imageAlt: "Hạ tầng máy chủ phiến AMD EPYC Gen 4 trong trung tâm dữ liệu",
    imageOnRight: true,
  },
  {
    id: "tech-connectivity",
    badge: "02 · KẾT NỐI & PHẦN CỨNG THẾ HỆ MỚI",
    title: "RAM DDR5 12 kênh & Chuẩn giao tiếp PCIe Gen 5 siêu tốc",
    summary:
      "Giải phóng hoàn toàn các điểm nghẽn cổ chai (bottleneck) về băng thông bộ nhớ và tốc độ truyền tải dữ liệu giữa CPU với các thiết bị lưu trữ Enterprise NVMe.",
    metrics: [
      { label: "Kênh nhớ DDR5", value: "12 Kênh" },
      { label: "Băng thông bus", value: "PCIe Gen 5" },
      { label: "Giao thức mở rộng", value: "CXL 1.1+" },
    ],
    bulletPoints: [
      "Bộ nhớ RAM DDR5 với bus 4800MHz+ mang lại thông lượng dữ liệu cao hơn 50% so với thế hệ DDR4 trước đây.",
      "Băng thông lane PCIe Gen 5 tăng gấp đôi lên đến 32 GT/s mỗi đường, khai thác tối đa tốc độ ổ cứng NVMe U.2 Gen 4.",
      "Hỗ trợ giao thức Compute Express Link (CXL 1.1+) tăng cường khả năng chia sẻ bộ nhớ cho các ứng dụng tính toán phân tán.",
    ],
    imageSrc:
      "https://maychuviet.vn/wp-content/uploads/2023/02/AMD-Genoa-9654-CPU-4.jpg",
    imageAlt: "Vi xử lý AMD EPYC Genoa 9654 Gen 4 socket SP5 đa nhân",
    imageOnRight: false,
  },
  {
    id: "tech-security",
    badge: "03 · BẢO MẬT PHẦN CỨNG ĐA TẦNG",
    title: "AMD Infinity Guard - Lá chắn bảo vệ dữ liệu toàn diện",
    summary:
      "Bộ công nghệ bảo mật tích hợp sẵn trong silicon phần cứng giúp mã hóa bộ nhớ và bảo vệ máy ảo VPS an toàn tuyệt đối trước các nguy cơ tấn công xâm nhập.",
    metrics: [
      { label: "Khóa mã hóa phần cứng", value: "2X Dung lượng" },
      { label: "Mã hóa bộ nhớ", value: "AES-128 / 256" },
      { label: "Bảo vệ máy ảo", value: "AMD SEV-SNP" },
    ],
    bulletPoints: [
      "Secure Encrypted Virtualization (SEV-SNP) bảo vệ tính toàn vẹn của máy ảo, ngăn chặn mã độc từ hypervisor can thiệp.",
      "Secure Memory Encryption (SME) tự động mã hóa toàn bộ dữ liệu trên RAM bằng khóa sinh ngẫu nhiên từ phần cứng.",
      "Gấp đôi số lượng khóa mã hóa độc lập, đảm bảo môi trường đa người dùng hoàn toàn cô lập và bảo mật cao.",
    ],
    imageSrc:
      "https://www.amd.com/content/dam/amd/en/images/blogs/migrated-blogs/3604650-security-1.jpg",
    imageAlt: "Công nghệ bảo mật phần cứng AMD Infinity Guard và bảo vệ máy ảo",
    imageOnRight: true,
  },
];
