export type ProductCategory =
  | 'xo-dua'
  | 'mun-dua'
  | 'gia-the'
  | 'trong-lan'
  | 'phu-kien'

export interface Product {
  slug: string
  name: string
  category: ProductCategory
  tag?: string
  price: string
  shortDescription: string
  description: string
  specs: { label: string; value: string }[]
  seed: string
}

export const productCategories: { id: ProductCategory; label: string }[] = [
  { id: 'xo-dua', label: 'Xơ dừa nguyên liệu' },
  { id: 'mun-dua', label: 'Mụn dừa (Coco Peat)' },
  { id: 'gia-the', label: 'Giá thể phối trộn' },
  { id: 'trong-lan', label: 'Giá thể trồng lan' },
  { id: 'phu-kien', label: 'Phụ kiện xơ dừa' },
]

export const products: Product[] = [
  {
    slug: 'xo-dua-nguyen-chat-ep-kien',
    name: 'Xơ dừa nguyên chất ép kiện',
    category: 'xo-dua',
    tag: 'Bán chạy',
    price: '2.200.000đ / tấn',
    shortDescription:
      'Xơ dừa dài, chưa qua xử lý, ép kiện chặt tiện lưu kho và vận chuyển số lượng lớn.',
    description:
      'Xơ dừa được tách trực tiếp từ vỏ dừa khô, giữ nguyên độ dai và độ thoáng khí tự nhiên. Phù hợp làm nguyên liệu sản xuất tấm lót, dây thừng, hoặc ủ làm giá thể trồng cây công nghiệp.',
    specs: [
      { label: 'Độ ẩm', value: '≤ 18%' },
      { label: 'Quy cách', value: 'Kiện 100kg / 200kg' },
      { label: 'Chiều dài xơ', value: '15 – 25cm' },
      { label: 'Xuất xứ', value: 'Bến Tre' },
    ],
    seed: 'coir-bale',
  },
  {
    slug: 'mun-dua-da-xu-ly-chat-man',
    name: 'Mụn dừa đã xử lý chát, mặn',
    category: 'mun-dua',
    tag: 'Xuất khẩu',
    price: '850.000đ / m³',
    shortDescription:
      'Mụn dừa được ủ và rửa trôi tanin, kiểm soát EC/PH đạt chuẩn cho ươm giống và canh tác.',
    description:
      'Trải qua quy trình ủ vi sinh và rửa nước ngọt nhiều lần để loại bỏ tanin, lignin và muối, mụn dừa đạt độ tơi xốp và khả năng giữ ẩm lý tưởng, an toàn tuyệt đối cho bộ rễ cây con.',
    specs: [
      { label: 'EC', value: '≤ 0.5 mS/cm' },
      { label: 'pH', value: '5.5 – 6.5' },
      { label: 'Độ ẩm', value: '30 – 40%' },
      { label: 'Quy cách', value: 'Bao 20kg / 5kg nén khối' },
    ],
    seed: 'coco-peat-block',
  },
  {
    slug: 'mun-dua-ep-khoi-5kg',
    name: 'Mụn dừa ép khối 5kg',
    category: 'mun-dua',
    price: '65.000đ / khối',
    shortDescription:
      'Dạng nén khối tiện lợi, chỉ cần ngâm nước là nở ra thành giá thể sẵn sàng sử dụng.',
    description:
      'Sản phẩm được ép nén với tỷ lệ nở 1:6 – 1:8 khi ngâm nước, tiết kiệm chi phí vận chuyển và diện tích kho bãi, rất phù hợp cho nhà vườn quy mô nhỏ và trồng rau sạch tại nhà.',
    specs: [
      { label: 'Trọng lượng', value: '5kg / khối' },
      { label: 'Tỷ lệ nở', value: '1 : 6 – 1 : 8' },
      { label: 'EC', value: '≤ 0.5 mS/cm' },
      { label: 'Hạn sử dụng', value: '24 tháng' },
    ],
    seed: 'coco-brick',
  },
  {
    slug: 'gia-the-mun-dua-perlite',
    name: 'Giá thể mụn dừa phối Perlite',
    category: 'gia-the',
    tag: 'Mới',
    price: '19.000đ / bao 5kg',
    shortDescription:
      'Hỗn hợp mụn dừa và đá Perlite theo tỷ lệ tối ưu cho rau thủy canh và cây trong chậu.',
    description:
      'Được phối trộn theo tỷ lệ 70:30 giữa mụn dừa xử lý và Perlite giúp tăng độ thoáng khí, thoát nước tốt, hạn chế úng rễ — lựa chọn lý tưởng cho mô hình thủy canh và trồng rau ăn lá.',
    specs: [
      { label: 'Tỷ lệ phối trộn', value: 'Mụn dừa 70% – Perlite 30%' },
      { label: 'Độ thoáng khí', value: 'Cao' },
      { label: 'Quy cách', value: 'Bao 5kg / 20kg' },
      { label: 'Ứng dụng', value: 'Thủy canh, rau ăn lá, cây chậu' },
    ],
    seed: 'perlite-mix',
  },
  {
    slug: 'gia-the-uom-hat-giong',
    name: 'Giá thể ươm hạt giống',
    category: 'gia-the',
    price: '22.000đ / bao 5kg',
    shortDescription:
      'Mụn dừa mịn, sạch mầm bệnh, độ giữ ẩm cao giúp hạt giống nảy mầm đều và khỏe.',
    description:
      'Sản phẩm được rây mịn và tiệt trùng, loại bỏ nấm bệnh và cỏ dại, tối ưu cho giai đoạn ươm hạt và giâm cành — giai đoạn quyết định tỷ lệ sống của cả vụ mùa.',
    specs: [
      { label: 'Độ mịn', value: 'Rây lưới 4mm' },
      { label: 'Khả năng giữ ẩm', value: 'Rất cao' },
      { label: 'Quy cách', value: 'Bao 5kg / 20kg' },
      { label: 'Ứng dụng', value: 'Ươm hạt, giâm cành' },
    ],
    seed: 'seedling-mix',
  },
  {
    slug: 'gia-the-trong-lan-loai-1',
    name: 'Giá thể trồng lan loại 1',
    category: 'trong-lan',
    tag: 'Bán chạy',
    price: '38.000đ / bao 3kg',
    shortDescription:
      'Xơ dừa chẻ nhỏ, đã qua xử lý chát và diệt khuẩn, chuyên dùng cho lan Hồ Điệp, Dendro.',
    description:
      'Xơ dừa được chẻ thành miếng vừa, xử lý ngâm rửa nhiều lần để loại bỏ tanin và nấm bệnh, đảm bảo độ thông thoáng cho bộ rễ lan, hạn chế tối đa tình trạng úng và thối rễ.',
    specs: [
      { label: 'Kích thước miếng', value: '2 – 3cm' },
      { label: 'Xử lý', value: 'Ngâm rửa chát, diệt khuẩn' },
      { label: 'Quy cách', value: 'Bao 3kg / 10kg' },
      { label: 'Phù hợp', value: 'Lan Hồ Điệp, Dendro, Ngọc Điểm' },
    ],
    seed: 'orchid-bark',
  },
  {
    slug: 'luoi-xo-dua-trong-lan',
    name: 'Lưới xơ dừa trồng lan',
    category: 'trong-lan',
    price: '55.000đ / m²',
    shortDescription:
      'Tấm lưới dệt từ xơ dừa tự nhiên, dùng lót chậu hoặc ghép giò lan phong lan.',
    description:
      'Được dệt thủ công từ sợi xơ dừa dài, có độ bền cao, thoáng khí tốt và phân hủy chậm, thích hợp làm giá đỡ hoặc lớp lót giữ ẩm khi ghép lan lên thân cây hoặc giò gỗ.',
    specs: [
      { label: 'Chất liệu', value: 'Xơ dừa dệt tự nhiên' },
      { label: 'Kích thước', value: 'Khổ 1m x tùy chiều dài' },
      { label: 'Độ bền', value: '2 – 3 năm' },
      { label: 'Ứng dụng', value: 'Ghép lan, lót chậu treo' },
    ],
    seed: 'coir-mesh',
  },
  {
    slug: 'day-xo-dua-buoc-cay',
    name: 'Dây xơ dừa buộc cây',
    category: 'phu-kien',
    price: '15.000đ / cuộn 50m',
    shortDescription:
      'Dây bện từ sợi xơ dừa tự nhiên, chắc, phân hủy sinh học, an toàn cho cây trồng.',
    description:
      'Dây xơ dừa bện chắc tay, chịu lực tốt và không gây tổn thương thân cây khi cố định, đồng thời tự phân hủy sau thời gian sử dụng, thân thiện với môi trường canh tác hữu cơ.',
    specs: [
      { label: 'Chất liệu', value: '100% sợi xơ dừa' },
      { label: 'Chiều dài cuộn', value: '50m / cuộn' },
      { label: 'Khả năng phân hủy', value: '6 – 12 tháng' },
      { label: 'Ứng dụng', value: 'Buộc cây, làm giàn leo' },
    ],
    seed: 'coir-rope',
  },
  {
    slug: 'tham-xo-dua-chong-xoi-mon',
    name: 'Thảm xơ dừa chống xói mòn',
    category: 'phu-kien',
    tag: 'Xuất khẩu',
    price: 'Liên hệ báo giá',
    shortDescription:
      'Thảm sinh thái dệt từ xơ dừa, dùng phủ đất chống xói mòn cho taluy và bờ kè.',
    description:
      'Sản phẩm được các công trình nông nghiệp và thủy lợi ưa chuộng nhờ khả năng giữ đất, hạn chế xói mòn trong khi vẫn cho phép cây cỏ mọc xuyên qua thảm, thân thiện môi trường và tự phân hủy.',
    specs: [
      { label: 'Chất liệu', value: 'Xơ dừa dệt lưới' },
      { label: 'Khổ thảm', value: '2m x 50m' },
      { label: 'Trọng lượng', value: '400 – 900 g/m²' },
      { label: 'Ứng dụng', value: 'Chống xói mòn taluy, bờ kè' },
    ],
    seed: 'erosion-mat',
  },
]

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug)
}

export function getRelatedProducts(product: Product, limit = 3) {
  return products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, limit)
}
