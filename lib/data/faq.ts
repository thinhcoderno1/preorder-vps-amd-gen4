export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-01",
    question: "VPS AMD Gen 4 là gì và có gì vượt trội hơn các thế hệ trước?",
    answer:
      "VPS AMD Gen 4 là dịch vụ máy chủ ảo chạy trên nền tảng vi xử lý AMD EPYC thế hệ thứ 4 (kiến trúc Zen 4, tiến trình 5nm). So với thế hệ trước, dòng vi xử lý này tăng tới 14% chỉ số IPC (chỉ thị mỗi chu kỳ), tích hợp chuẩn RAM DDR5 băng thông cực cao và bus PCIe Gen 5 siêu tốc, giúp tốc độ xử lý cơ sở dữ liệu và tải trang web nhanh hơn gấp 2–3 lần.",
    category: "Sản phẩm & Hiệu năng",
  },
  {
    id: "faq-02",
    question: "Chương trình Pre-Order VPS AMD Gen 4 diễn ra khi nào và có ưu đãi gì?",
    answer:
      "Chương trình Pre-Order chính thức mở đăng ký giữ chỗ ngay từ hôm nay. Khách hàng đặt trước sẽ nhận ngay đặc quyền giảm 30% vĩnh viễn (áp dụng suốt chu kỳ sử dụng và các lần gia hạn tiếp theo), ưu tiên kích hoạt bàn giao máy đầu tiên, kèm gói hỗ trợ di chuyển dữ liệu miễn phí từ nhà cung cấp cũ.",
    category: "Chương trình Pre-Order",
  },
  {
    id: "faq-03",
    question: "Sau khi đặt trước Pre-Order, khi nào tôi nhận được thông tin bàn giao máy chủ?",
    answer:
      "Cụm máy chủ VPS AMD Gen 4 sẽ chính thức được kích hoạt và bàn giao thông tin đăng nhập (IP, Root password, VNC console) qua email đăng ký cho quý khách vào đầu Tháng 10. Đội ngũ kỹ thuật InterData sẽ chủ động liên hệ để hỗ trợ cấu hình và chuyển dữ liệu theo yêu cầu.",
    category: "Chương trình Pre-Order",
  },
  {
    id: "faq-04",
    question: "Mức giá ưu đãi giảm 30% khi Pre-Order có được áp dụng khi gia hạn không?",
    answer:
      "Có. Mức giá ưu đãi 30% trong chương trình Pre-order được InterData áp dụng cố định trọn đời chu kỳ sử dụng của gói dịch vụ. Khi quý khách gia hạn theo tháng, quý hoặc năm, hệ thống vẫn duy trì nguyên mức giá ưu đãi này mà không tăng giá.",
    category: "Chương trình Pre-Order",
  },
  {
    id: "faq-05",
    question: "Cấu hình RAM DDR5 và SSD NVMe U.2 Gen 4 mang lại lợi ích gì cho website/ứng dụng?",
    answer:
      "RAM DDR5 cung cấp băng thông truyền dữ liệu nhanh hơn 50% so với DDR4 và tích hợp công nghệ sửa lỗi on-die ECC. Kết hợp cùng ổ cứng Enterprise NVMe U.2 Gen 4 với tốc độ đọc ghi tuần tự trên 6.000 MB/s, hệ thống giải quyết triệt để vấn đề nghẽn cổ chai I/O, giúp các website thương mại điện tử, cổng tin tức hay ứng dụng AI phản hồi tức thì với độ trễ cực thấp.",
    category: "Sản phẩm & Hiệu năng",
  },
  {
    id: "faq-06",
    question: "VPS AMD Gen 4 của InterData được đặt tại Datacenter nào?",
    answer:
      "Hệ thống máy chủ VPS AMD Gen 4 của InterData được đặt tại các trung tâm dữ liệu chuẩn Tier 3 quốc tế hàng đầu tại Việt Nam như Viettel IDC và FPT Telecom, với hệ thống nguồn điện dự phòng N+1, điều hòa chính xác và kết nối trực tiếp vào mạng trục quốc gia VNIX mang lại tốc độ mạng ổn định và ping nội địa dưới 5ms.",
    category: "Hạ tầng & Mạng",
  },
  {
    id: "faq-07",
    question: "Tôi có được toàn quyền quản trị (Full Root Access / Administrator) không?",
    answer:
      "Hoàn toàn có. Quý khách nhận toàn quyền quản trị cao nhất (Root đối với Linux hoặc Administrator đối với Windows Server). Bạn có thể tự do cài đặt bất kỳ gói phần mềm (Docker, Node.js, Python, NGINX, LiteSpeed, MySQL...), cấu hình tường lửa và tùy biến môi trường theo ý muốn.",
    category: "Kỹ thuật & Quản trị",
  },
  {
    id: "faq-08",
    question: "InterData có hỗ trợ chuyển dữ liệu từ nhà cung cấp khác về VPS mới không?",
    answer:
      "Có. Đội ngũ kỹ sư của InterData sẽ hỗ trợ di chuyển toàn bộ mã nguồn, cơ sở dữ liệu và cấu hình domain/SSL từ máy chủ hoặc hosting cũ của quý khách sang VPS AMD Gen 4 hoàn toàn miễn phí, cam kết quá trình chuyển đổi diễn ra an toàn và không gây gián đoạn hoạt động của website.",
    category: "Dịch vụ & Hỗ trợ",
  },
  {
    id: "faq-09",
    question: "Chính sách cam kết chất lượng dịch vụ (SLA) và Uptime của InterData như thế nào?",
    answer:
      "InterData cam kết mức độ sẵn sàng dịch vụ (Uptime SLA) đạt tối thiểu 99.9% hàng tháng. Trong trường hợp hệ thống gặp sự cố hạ tầng máy chủ làm gián đoạn ngoài thời gian bảo trì định kỳ đã thông báo trước, InterData sẽ thực hiện chính sách bồi thường theo đúng thỏa thuận mức độ dịch vụ (SLA) được công bố trên website.",
    category: "Chính sách & Điều khoản",
  },
  {
    id: "faq-10",
    question: "Quy định và chính sách hoàn tiền (Refund Policy) tại InterData ra sao?",
    answer:
      "Theo Quy định đổi trả và hoàn trả tiền của InterData, khách hàng có thể gửi yêu cầu hoàn tiền qua hệ thống Ticket hỗ trợ từ email đăng ký dịch vụ nếu chất lượng dịch vụ không đúng như cam kết. Bộ phận chăm sóc khách hàng sẽ tiếp nhận, xác minh trong 01 đến 05 ngày làm việc và hoàn tiền vào tài khoản support của quý khách trên hệ thống.",
    category: "Chính sách & Điều khoản",
  },
  {
    id: "faq-11",
    question: "Hệ thống Anti-DDoS tại InterData hoạt động như thế nào để bảo vệ VPS?",
    answer:
      "Hạ tầng InterData được trang bị lá chắn tường lửa Anti-DDoS chuyên dụng với năng lực lọc lưu lượng lên đến hàng trăm Gbps. Khi phát hiện các cuộc tấn công DDoS ở tầng mạng L3/L4 (SYN Flood, UDP Flood, ICMP) hoặc tầng ứng dụng L7 (HTTP Flood), hệ thống sẽ tự động chuyển hướng và lọc sạch luồng dữ liệu độc hại trong vòng 3 giây mà không làm gián đoạn người dùng thật.",
    category: "Bảo mật & An toàn",
  },
  {
    id: "faq-12",
    question: "Tôi có thể cài đặt những hệ điều hành nào trên VPS AMD Gen 4?",
    answer:
      "Hệ thống hỗ trợ cài đặt tự động 1-click hầu hết các hệ điều hành Linux phổ biến hiện nay như Ubuntu (20.04, 22.04, 24.04 LTS), Debian (11, 12), AlmaLinux, Rocky Linux, CentOS, cũng như hệ điều hành Windows Server (2016, 2019, 2022). Ngoài ra quý khách cũng có thể tự gắn file ISO tùy chỉnh qua VNC.",
    category: "Kỹ thuật & Quản trị",
  },
  {
    id: "faq-13",
    question: "Dịch vụ có hỗ trợ sao lưu dữ liệu tự động (Automated Backup / Snapshot) không?",
    answer:
      "Có. Tất cả các gói VPS AMD Gen 4 đều được tích hợp tính năng sao lưu dữ liệu tự động hàng tuần sang cụm máy chủ lưu trữ backup độc lập. Bên cạnh đó, bạn có thể chủ động tạo các bản Snapshot nhanh trên Portal quản trị trước khi thực hiện nâng cấp hệ thống hoặc thay đổi mã nguồn quan trọng.",
    category: "Kỹ thuật & Quản trị",
  },
  {
    id: "faq-14",
    question: "InterData hỗ trợ những hình thức thanh toán nào (VNPAY, Chuyển khoản ngân hàng...)?",
    answer:
      "InterData hỗ trợ đa dạng phương thức thanh toán an toàn và tiện lợi, bao gồm: Chuyển khoản ngân hàng tự động qua mã VietQR (kích hoạt tức thì 24/7), cổng thanh toán VNPAY (thẻ ATM nội địa, QR Pay, thẻ quốc tế Visa/Mastercard/JCB), MoMo, ZaloPay và ví điện tử.",
    category: "Chính sách & Điều khoản",
  },
  {
    id: "faq-15",
    question: "Khi cần nâng cấp thêm CPU, RAM hoặc ổ cứng thì quy trình thực hiện thế nào?",
    answer:
      "Quý khách có thể chủ động yêu cầu nâng cấp gói hoặc mở rộng từng tài nguyên (thêm vCPU, dung lượng RAM DDR5, dung lượng ổ cứng NVMe, IP bổ sung) trực tiếp tại trang quản trị khách hàng. Hệ thống chỉ mất từ 1 đến 2 phút để áp dụng tài nguyên mới mà hoàn toàn bảo toàn nguyên vẹn dữ liệu.",
    category: "Dịch vụ & Hỗ trợ",
  },
  {
    id: "faq-16",
    question: "Làm thế nào để liên hệ hỗ trợ kỹ thuật khi gặp sự cố trong quá trình sử dụng?",
    answer:
      "Quý khách có thể gửi yêu cầu trợ giúp kỹ thuật 24/7/365 qua cổng Ticket tại https://support.interdata.vn/, gọi trực tiếp tổng đài hotline 1900 636 041, hoặc nhắn tin qua Livechat trên website interdata.vn. Đội ngũ kỹ sư trực ca cam kết phản hồi và xử lý nhanh chóng trong thời gian sớm nhất.",
    category: "Dịch vụ & Hỗ trợ",
  },
];
