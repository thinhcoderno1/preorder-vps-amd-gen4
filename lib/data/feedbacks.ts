export interface CustomerFeedback {
  id: string;
  author: string;
  position: string;
  company: string;
  content: string;
  rating: number;
  avatarText: string;
}

export const CUSTOMER_FEEDBACKS: CustomerFeedback[] = [
  {
    id: "fb-1",
    author: "Đồng Hải Triều",
    position: "Giám Đốc Điều Hành",
    company: "ĐỒNG HỒ HẢI TRIỀU",
    content:
      "Chất lượng dịch vụ rất tốt! Đội ngũ hỗ trợ mau chóng, phối hợp nhịp nhàng để hỗ trợ mấy ca khó! Linh hoạt xử lý mấy tình huống ngoài phạm vi trách nhiệm luôn. Rất tuyệt vời.",
    rating: 5,
    avatarText: "HT",
  },
  {
    id: "fb-2",
    author: "Trần Mạnh Hùng",
    position: "Founder & CEO",
    company: "DIGIZONE VIỆT NAM",
    content:
      "Bên mình là Agency về thiết kế web và Ads nên rất chú trọng về tính ổn định, bảo mật của VPS để đảm bảo dịch vụ cho khách hàng. Từ khi dùng InterData, hạ tầng rất mạnh, thường xuyên cập nhật server mới, tốc độ kết nối nhanh và đội ngũ support nhiệt tình.",
    rating: 5,
    avatarText: "MH",
  },
  {
    id: "fb-3",
    author: "Tạ Quốc Khánh",
    position: "Giám Đốc Công Nghệ",
    company: "CÔNG TY CỔ PHẦN JOBKEY",
    content:
      "Tôi đang sử dụng nhiều VPS tại Interdata chạy hàng nghìn trang web từ 2022 đến nay. Cảm nhận của tôi về dịch vụ là rất tốt, website hoạt động ổn định, đội ngũ hỗ trợ kỹ thuật nhiệt tình và nhanh chóng.",
    rating: 5,
    avatarText: "QK",
  },
  {
    id: "fb-4",
    author: "Thắng Nguyễn",
    position: "Quản Lý Hệ Thống",
    company: "UMIX VIỆT NAM",
    content:
      "Tôi đã chuyển toàn bộ website Umix sang chạy ở InterData. Điều tôi hài lòng nhất chính là sự nhiệt tình của các bạn, hỗ trợ xử lý mọi vấn đề một cách nhanh chóng ngay cả lúc nửa đêm.",
    rating: 5,
    avatarText: "TN",
  },
  {
    id: "fb-5",
    author: "Nguyễn Cao Khánh",
    position: "Technical Lead",
    company: "GOLDEN TOWN",
    content:
      "Mình dùng VPS bên InterData một thời gian rồi, thấy ổn định với tốc độ xử lý nhanh phết. Bảo mật với hiệu suất cũng tốt nữa. Thích nhất là support 24/7 rất nhiệt tình, nhờ vậy mà mình đỡ lo khi vận hành.",
    rating: 5,
    avatarText: "CK",
  },
  {
    id: "fb-6",
    author: "Hoàng Minh Tuấn",
    position: "Trưởng Phòng Kỹ Thuật",
    company: "E-COMMERCE VIETNAM",
    content:
      "Từ lúc chuyển qua dùng VPS của InterData, mình thấy website chạy mượt hơn hẳn, hiếm khi gặp lỗi. Đội ngũ hỗ trợ cũng rất chuyên nghiệp, lúc nào cần là phản hồi liền trong vài phút.",
    rating: 5,
    avatarText: "MT",
  },
];
