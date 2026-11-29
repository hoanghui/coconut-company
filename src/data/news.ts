export interface Article {
  slug: string
  title: string
  excerpt: string
  content: string[]
  date: string
  category: string
  seed: string
}

export const articles: Article[] = [
  {
    slug: 'bi-quyet-uom-hat-ty-le-nay-mam-100',
    title: 'Bí quyết ươm hạt tỷ lệ nảy mầm 100% với giá thể mụn dừa',
    excerpt:
      'Chọn đúng loại mụn dừa và xử lý sơ bộ trước khi gieo là hai yếu tố quyết định tỷ lệ nảy mầm của hạt giống.',
    content: [
      'Mụn dừa dùng để ươm hạt cần được xử lý sạch tanin và mầm bệnh, có độ mịn đồng đều và khả năng giữ ẩm cao nhưng không gây úng.',
      'Trước khi gieo, nên làm ẩm giá thể đạt khoảng 60-70% độ ẩm bão hòa, tránh tưới quá đẫm khiến hạt bị thối trước khi nảy mầm.',
      'Duy trì nhiệt độ ổn định và che phủ nhẹ trong 3-5 ngày đầu sẽ giúp hạt giống nảy mầm đều và phát triển bộ rễ khỏe mạnh ngay từ giai đoạn đầu.',
    ],
    date: '2026-08-12',
    category: 'Kỹ thuật canh tác',
    seed: 'seed-germination',
  },
  {
    slug: 'nhan-biet-mun-dua-da-xu-ly-dat-chuan',
    title: 'Cách nhận biết mụn dừa đã qua xử lý chát, mặn đạt chuẩn',
    excerpt:
      'Không phải loại mụn dừa nào trên thị trường cũng đã được xử lý đúng cách — đây là cách kiểm tra nhanh trước khi mua.',
    content: [
      'Mụn dừa chưa xử lý thường có màu nâu sẫm, mùi hắc và khi ngâm nước sẽ cho ra nước có màu nâu đậm — dấu hiệu còn nhiều tanin và muối.',
      'Cách đơn giản nhất là đo chỉ số EC của giá thể sau khi ngâm nước 30 phút, chỉ số an toàn nên ở mức dưới 0.5 mS/cm.',
      'Nên yêu cầu nhà cung cấp cung cấp phiếu kiểm định EC/pH đi kèm từng lô hàng để đảm bảo chất lượng đồng đều.',
    ],
    date: '2026-08-05',
    category: 'Kiến thức sản phẩm',
    seed: 'ec-ph-test',
  },
  {
    slug: 'cong-thuc-phoi-tron-gia-the-chuan',
    title: 'Công thức phối trộn giá thể: mụn dừa – tro trấu – phân trùn quế',
    excerpt:
      'Một công thức phối trộn giá thể cân bằng dinh dưỡng và độ thoáng khí, phù hợp với hầu hết các loại rau màu.',
    content: [
      'Tỷ lệ phổ biến được khuyến nghị là 50% mụn dừa, 30% tro trấu và 20% phân trùn quế, đảm bảo cân bằng giữa giữ ẩm, thoáng khí và dinh dưỡng.',
      'Với cây ưa ẩm như rau ăn lá, có thể tăng tỷ lệ mụn dừa lên 60% để tăng khả năng giữ nước.',
      'Nên trộn đều và ủ hỗn hợp từ 3-5 ngày trước khi sử dụng để các thành phần ổn định và hạn chế sốc rễ cho cây con.',
    ],
    date: '2026-07-28',
    category: 'Kỹ thuật canh tác',
    seed: 'soil-mix',
  },
  {
    slug: 'ung-dung-xo-dua-nha-kinh-cong-nghe-cao',
    title: 'Ứng dụng xơ dừa trong canh tác nhà kính công nghệ cao',
    excerpt:
      'Xơ dừa đang trở thành lựa chọn hàng đầu thay thế đất truyền thống trong các mô hình nhà kính hiện đại.',
    content: [
      'So với đất truyền thống, xơ dừa có trọng lượng nhẹ hơn, dễ kiểm soát dinh dưỡng và hạn chế mầm bệnh từ đất lây lan.',
      'Trong hệ thống tưới nhỏ giọt, xơ dừa giúp phân phối nước và dinh dưỡng đồng đều đến từng gốc cây, tối ưu năng suất trên cùng diện tích canh tác.',
      'Nhiều mô hình trồng dưa lưới, cà chua công nghệ cao tại Việt Nam đã chuyển hoàn toàn sang giá thể xơ dừa để chuẩn hóa quy trình sản xuất.',
    ],
    date: '2026-07-15',
    category: 'Nông nghiệp công nghệ cao',
    seed: 'greenhouse',
  },
  {
    slug: 'so-sanh-mun-dua-nen-khoi-va-mun-dua-roi',
    title: 'So sánh mụn dừa nén khối và mụn dừa rời: nên chọn loại nào?',
    excerpt:
      'Mỗi dạng đóng gói phù hợp với một nhu cầu sử dụng khác nhau — cùng so sánh ưu nhược điểm của từng loại.',
    content: [
      'Mụn dừa nén khối tiết kiệm chi phí vận chuyển và diện tích lưu kho, phù hợp cho hộ gia đình và nhà vườn quy mô nhỏ.',
      'Mụn dừa rời tiện sử dụng ngay, phù hợp cho các trang trại quy mô lớn cần khối lượng lớn và không muốn mất thời gian ngâm nở.',
      'Về chất lượng, cả hai dạng đều tương đương nếu cùng một quy trình xử lý — sự khác biệt chủ yếu nằm ở tính tiện lợi khi sử dụng.',
    ],
    date: '2026-07-02',
    category: 'Kiến thức sản phẩm',
    seed: 'compare-coco',
  },
  {
    slug: 'xuat-khau-xo-dua-viet-nam-tiem-nang',
    title: 'Xuất khẩu xơ dừa Việt Nam: tiềm năng và tiêu chuẩn quốc tế',
    excerpt:
      'Việt Nam đang là một trong những quốc gia xuất khẩu xơ dừa và mụn dừa hàng đầu thế giới nhờ vùng nguyên liệu dồi dào.',
    content: [
      'Bến Tre và các tỉnh Đồng bằng sông Cửu Long sở hữu vùng nguyên liệu dừa rộng lớn, tạo lợi thế cạnh tranh cho ngành xuất khẩu xơ dừa.',
      'Để xuất khẩu sang các thị trường khó tính như Nhật Bản, Hàn Quốc, EU, sản phẩm cần đạt tiêu chuẩn nghiêm ngặt về EC, pH và độ ẩm.',
      'Đầu tư vào dây chuyền xử lý khép kín và hệ thống kiểm định chất lượng là yếu tố then chốt giúp doanh nghiệp Việt Nam giữ vững thị phần xuất khẩu.',
    ],
    date: '2026-06-20',
    category: 'Tin ngành',
    seed: 'export-container',
  },
]

export function getArticleBySlug(slug: string) {
  return articles.find((a) => a.slug === slug)
}
