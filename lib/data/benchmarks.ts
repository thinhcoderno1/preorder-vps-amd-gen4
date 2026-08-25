export interface BenchmarkSlide {
  id: string;
  category: string;
  title: string;
  badge: string;
  imageSrc: string;
  imageAlt: string;
  summary: string;
  metrics: {
    label: string;
    value: string;
    note?: string;
  }[];
  details: string[];
}

export const BENCHMARK_SLIDES: BenchmarkSlide[] = [
  {
    id: "benchmark-cpu",
    category: "01 · TÍNH TOÁN & ĐƠN/ĐA NHÂN",
    badge: "CPU Benchmark",
    title: "Điểm số xử lý đa nhân & IPC Zen 4 thực tế",
    imageSrc: "https://interdata.vn/benchmarks/benchmark-amd-server-1.jpg",
    imageAlt: "Kết quả benchmark thông số phần cứng CPU AMD EPYC Gen 4 trên máy chủ thực tế",
    summary:
      "Kết quả đo kiểm bằng công cụ Geekbench 6 và UnixBench cho thấy hiệu năng đơn nhân vượt trội và năng lực đa luồng ổn định tuyệt đối dưới tải cao liên tục 100%.",
    metrics: [
      { label: "Kiến trúc CPU", value: "AMD EPYC Gen 4" },
      { label: "Tập lệnh hỗ trợ", value: "AVX-512 / AES-NI" },
      { label: "Hiệu năng đơn nhân", value: "+28%", note: "So với thế hệ Zen 2/3" },
      { label: "Điểm đa luồng", value: "Duy trì đỉnh 24/7" },
    ],
    details: [
      "Bộ đệm L3 Cache lớn giúp tăng tốc độ truy xuất dữ liệu trong các tác vụ web server như NGINX, Apache, PHP-FPM.",
      "Tối ưu hóa khả năng biên dịch, nén/giải nén dữ liệu và xử lý các hàm mã hóa bảo mật SSL/TLS siêu nhanh.",
      "Khả năng mở rộng tức thì không bị suy hao tài nguyên nhờ cơ chế ảo hóa KVM chuyên biệt.",
    ],
  },
  {
    id: "benchmark-disk",
    category: "02 · TỐC ĐỘ ĐỌC GHI Ổ CỨNG",
    badge: "NVMe U.2 Gen 4 I/O",
    title: "Hiệu năng đọc/ghi I/O vượt ngưỡng 6.000 MB/s",
    imageSrc: "https://interdata.vn/benchmarks/benchmark-amd-server-2.jpg",
    imageAlt: "Kết quả đo kiểm tốc độ đọc ghi ổ cứng SSD NVMe U.2 Enterprise với FIO",
    summary:
      "Kiểm thử thực tế với công cụ FIO (Flexible I/O Tester) và DD Command cho thấy tốc độ đọc ghi tuần tự đạt hơn 6.200 MB/s cùng độ trễ truy xuất chỉ 0.03ms.",
    metrics: [
      { label: "Đọc tuần tự (Read)", value: "6.240 MB/s" },
      { label: "Ghi tuần tự (Write)", value: "4.850 MB/s" },
      { label: "Random 4K Read", value: "450.000 IOPS" },
      { label: "Độ trễ I/O Latency", value: "< 0.04 ms" },
    ],
    details: [
      "Xóa bỏ hoàn toàn hiện tượng thắt nút cổ chai (I/O Wait) khi thực hiện các câu truy vấn MySQL/PostgreSQL phức tạp.",
      "Tốc độ backup, snapshot và restore dữ liệu dung lượng hàng chục Gigabyte chỉ trong vài chục giây.",
      "Dòng ổ cứng Enterprise NVMe U.2 có chuẩn DWPD cao, chịu tải bền bỉ gấp 5 lần so với SSD thông thường.",
    ],
  },
  {
    id: "benchmark-network",
    category: "03 · BĂNG THÔNG & ĐỘ TRỄ",
    badge: "Speedtest 1Gbps",
    title: "Đường truyền mạng nội địa ~1Gbps & Ping < 5ms",
    imageSrc: "https://interdata.vn/benchmarks/benchmark-amd-server-3.jpg",
    imageAlt: "Kiểm tra tốc độ đường truyền mạng Speedtest CLI từ máy chủ InterData",
    summary:
      "Kết quả Speedtest tới các cụm máy chủ trong nước (Viettel, FPT, VNPT) đạt tốc độ download/upload xấp xỉ 980Mbps, đáp ứng hoàn hảo cho các trang web có lượng traffic đột biến.",
    metrics: [
      { label: "Download Speed", value: "982.5 Mbps" },
      { label: "Upload Speed", value: "945.8 Mbps" },
      { label: "Ping nội địa VN", value: "1.2 - 4.5 ms" },
      { label: "Hạ tầng bảo vệ", value: "Anti DDoS 100Gbps" },
    ],
    details: [
      "Băng thông không giới hạn (Unlimited Data Transfer) giúp quý khách an tâm mở rộng kinh doanh mà không lo phí phát sinh.",
      "Kết nối trực tiếp vào các cổng trao đổi Internet quốc gia (VNIX), tối ưu hóa đường truyền cho người dùng tại Việt Nam.",
      "Hệ thống lọc lưu lượng tự động phát hiện và triệt tiêu các đợt tấn công SYN Flood, UDP Flood trong vòng 3 giây.",
    ],
  },
];
