export interface NavItem {
  label: string;
  href: string;
  children?: {
    label: string;
    href: string;
    description?: string;
  }[];
}

export const TOPBAR_LINKS = {
  register: "https://support.interdata.vn/register.php",
  login: "https://support.interdata.vn/index.php?rp=/login",
  phone: "1900 636 041",
  email: "support@interdata.vn",
};

export const MAIN_NAV_ITEMS: NavItem[] = [
  {
    label: "Cloud Server",
    href: "https://interdata.vn/cloud-server/",
    children: [
      {
        label: "AMD Gen 3 Cloud",
        href: "https://interdata.vn/amd-epyc-gen3-cloud/",
        description: "Máy chủ đám mây hiệu năng cao AMD EPYC Milan",
      },
      {
        label: "Intel Platinum Gen 2 Cloud",
        href: "https://interdata.vn/intel-platinum-gen2-cloud/",
        description: "Hạ tầng Intel Xeon Platinum tối ưu doanh nghiệp",
      },
    ],
  },
  {
    label: "Thuê VPS",
    href: "https://interdata.vn/thue-vps/",
    children: [
      {
        label: "VPS AMD",
        href: "https://interdata.vn/vps-amd/",
        description: "VPS vi xử lý AMD EPYC chuyên biệt",
      },
      {
        label: "VPS Platinum",
        href: "https://interdata.vn/platinum/",
        description: "VPS Intel Platinum hiệu năng vượt trội",
      },
      {
        label: "VPS GOLD NVMe U.2",
        href: "https://interdata.vn/vps-gold-nvme-u2/",
        description: "Tốc độ đọc ghi cực nhanh với SSD Enterprise",
      },
      {
        label: "VPS Linux",
        href: "https://interdata.vn/vps-linux/",
        description: "Ubuntu, CentOS, Debian tối ưu hạ tầng",
      },
      {
        label: "VPS Windows",
        href: "https://interdata.vn/vps-windows-enterprise/",
        description: "Giao diện Windows Server bản quyền mượt mà",
      },
      {
        label: "VPS n8n",
        href: "https://interdata.vn/vps-n8n/",
        description: "Tự động hóa quy trình workflow tự động",
      },
      {
        label: "VPS Vibe Coding",
        href: "https://interdata.vn/vps-vibe-coding/",
        description: "Môi trường triển khai AI & lập trình 1-click",
      },
    ],
  },
  {
    label: "Thuê Máy Chủ",
    href: "https://interdata.vn/vietnam-dedicated-server/",
  },
  {
    label: "Chỗ Đặt Máy Chủ",
    href: "#",
    children: [
      {
        label: "Chỗ Đặt Máy Chủ Việt Nam",
        href: "https://interdata.vn/vietnam-co-location/",
        description: "Datacenter chuẩn Tier 3 tại FPT, Viettel, VNPT",
      },
      {
        label: "Chỗ Đặt Máy Chủ US",
        href: "https://interdata.vn/usa-co-location/",
        description: "Hạ tầng máy chủ quốc tế tại Hoa Kỳ",
      },
    ],
  },
  {
    label: "Thuê Hosting",
    href: "https://interdata.vn/thue-hosting/",
    children: [
      {
        label: "Hosting AMD",
        href: "https://interdata.vn/hosting-amd/",
        description: "Hosting tốc độ cao trên nền tảng chip AMD",
      },
      {
        label: "Hosting NVMe",
        href: "https://interdata.vn/nvme-cloud-hosting-1gbps/",
        description: "Cổng mạng 1Gbps kết hợp NVMe siêu tốc",
      },
      {
        label: "SEO Hosting 20 IP",
        href: "https://interdata.vn/hosting/seo-hosting/",
        description: "Nhiều dải IP Class C phục vụ hệ thống PBN",
      },
      {
        label: "Singapore Hosting",
        href: "https://interdata.vn/hosting/singapore-hosting/",
        description: "Vị trí máy chủ tại Singapore cho traffic quốc tế",
      },
      {
        label: "Free Hosting",
        href: "https://interdata.vn/free-hosting/",
        description: "Gói lưu trữ website miễn phí trải nghiệm",
      },
    ],
  },
];

export const FOOTER_COLUMNS = {
  col1: {
    companyName: "CÔNG TY CỔ PHẦN INTER GROUP",
    address: "211 Đường số 5, P. Bình Trưng, TP. Hồ Chí Minh",
    mapUrl: "https://maps.app.goo.gl/JdnrU5N9xWYKShqt5",
    taxCode: "0316918910",
    phone: "1900 636 041",
    email: "support@interdata.vn",
  },
  col2: {
    title: "Dịch vụ",
    links: [
      { label: "Thuê chỗ đặt máy chủ", href: "https://interdata.vn/vietnam-co-location" },
      { label: "Thuê máy chủ", href: "https://interdata.vn/vietnam-dedicated-server" },
      { label: "Thuê Cloud Server", href: "https://interdata.vn/cloud-server/" },
      { label: "Thuê VPS", href: "https://interdata.vn/thue-vps/" },
      { label: "Thuê Hosting", href: "https://interdata.vn/thue-hosting/" },
      { label: "Đăng ký tên miền", href: "https://support.interdata.vn/cart.php?a=add&domain=register" },
    ],
  },
  col3: {
    title: "Thông tin thêm",
    links: [
      { label: "Blog", href: "https://interdata.vn/blog/" },
      { label: "Giới thiệu", href: "https://interdata.vn/about-us" },
      { label: "Liên hệ", href: "https://interdata.vn/contact" },
      { label: "Khuyến mãi", href: "https://interdata.vn/blog/khuyen-mai/" },
      { label: "Sự kiện", href: "https://interdata.vn/blog/su-kien/" },
    ],
  },
  col4: {
    title: "Quy định và Chính sách",
    links: [
      { label: "Chính sách bảo mật", href: "https://interdata.vn/privacy-policy" },
      { label: "Chính sách xử lý khiếu nại", href: "https://interdata.vn/chinh-sach-xu-ly-khieu-nai" },
      { label: "Cam kết dịch vụ (SLA)", href: "https://interdata.vn/service-level-agreement" },
      { label: "Điều khoản sử dụng dịch vụ", href: "https://interdata.vn/terms-and-condition" },
      { label: "Hình thức thanh toán", href: "https://interdata.vn/hinh-thuc-thanh-toan" },
      { label: "Hướng dẫn thanh toán trên VNPAY", href: "https://interdata.vn/huong-dan-thanh-toan-vnpay" },
      { label: "Quy định đổi trả và hoàn trả tiền", href: "https://interdata.vn/refund-policy" },
      { label: "Quy định sử dụng tên miền", href: "https://interdata.vn/quy-dinh-su-dung-ten-mien" },
    ],
  },
  col5: {
    title: "Câu hỏi thường gặp",
    links: [
      { label: "Hướng dẫn gửi Tickets hỗ trợ", href: "https://interdata.vn/blog/huong-dan-gui-yeu-cau-ho-tro-tai-interdata/" },
      { label: "Hướng dẫn thay đổi thông tin quản trị", href: "https://interdata.vn/blog/thay-doi-thong-tin-quan-tri-interdata/" },
    ],
  },
};
