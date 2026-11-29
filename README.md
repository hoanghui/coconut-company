# Tiến Phước Tài — Website

Website công ty **Tiến Phước Tài** (xơ dừa & mụn dừa), xây dựng theo phong cách
hiện đại, lấy cảm hứng bố cục từ [duaxanh.vn](https://duaxanh.vn).

## Công nghệ

- React 19 + TypeScript
- Vite 8
- React Router 7 (nhiều trang, client-side routing)
- Tailwind CSS 4
- lucide-react (icon)

## Chạy dự án

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # build production vào dist/
npm run preview   # xem thử bản build
```

## Cấu trúc thư mục

```
src/
  components/
    layout/     Header, Footer, Layout (khung trang + nút hotline nổi)
    ui/         Container, Button, Badge, ArtPanel, PageHero, SectionHeading...
    home/       Các section riêng của trang chủ
    products/   ProductCard, CategoryFilter
    news/       NewsCard
  data/         Nội dung: company.ts, products.ts, news.ts
  pages/        Home, About, Products, ProductDetail, News, NewsDetail, Contact, NotFound
```

## Trước khi đưa lên production

Nội dung hiện là dữ liệu mẫu, cần thay thế bằng thông tin thật:

- `src/data/company.ts` — thông tin công ty, hotline, email, địa chỉ, số liệu
  thống kê, **testimonials khách hàng (hiện là placeholder minh hoạ)**.
- `src/data/products.ts`, `src/data/news.ts` — danh sách sản phẩm và bài viết.
- Ảnh sản phẩm/hình ảnh hiện đang dùng `ArtPanel` (khối gradient + icon theo
  màu thương hiệu) thay cho ảnh thật — nên thay bằng ảnh chụp thực tế trong
  `components/ui/ArtPanel.tsx` hoặc thay từng nơi sử dụng bằng thẻ `<img>`.
- Bản đồ trong trang Liên hệ (`src/pages/Contact.tsx`) đang trỏ tới vị trí
  "Bến Tre" chung — nên cập nhật toạ độ/địa chỉ chính xác của nhà máy.
