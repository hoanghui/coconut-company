# Tiến Phước Tài — Website + Admin

Website công ty **Tiến Phước Tài** (xơ dừa & mụn dừa): giao diện hiện đại, chuẩn SEO, kèm trang quản trị
để khách tự cập nhật nội dung.

## Công nghệ

- **Next.js 16** (App Router, Server Components, ISR) + React 19 + TypeScript
- **Payload CMS 3** chạy ngay trong app → trang quản trị tại `/admin` (tiếng Việt)
- **Tailwind CSS 4**, `next/font`, `next/image`, lucide-react
- DB: **SQLite** khi phát triển, **Postgres** (Neon…) khi deploy — chọn tự động theo `DATABASE_URL`
- Ảnh: lưu local `./media`, hoặc **Vercel Blob** nếu có `BLOB_READ_WRITE_TOKEN`
- **pnpm**, Vitest, oxlint

## Chạy dự án

```bash
pnpm install
cp .env.example .env          # rồi đặt PAYLOAD_SECRET (openssl rand -hex 32)
pnpm seed                     # nạp dữ liệu mẫu + tạo tài khoản admin
pnpm dev                      # http://localhost:3000   |   admin: /admin
```

Tài khoản admin mặc định lấy từ `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` trong `.env`.
**Đổi mật khẩu ngay khi dùng thật.**

| Lệnh | Việc |
|---|---|
| `pnpm build && pnpm start` | build & chạy production |
| `pnpm test` | unit test (slug, schema form, SEO/JSON-LD, rate limit) |
| `pnpm typecheck` / `pnpm lint` | kiểm tra kiểu / lint |
| `pnpm generate:types` | sinh lại `src/payload-types.ts` sau khi sửa collection |
| `pnpm generate:importmap` | sinh lại import map của admin sau khi thêm component admin |

## Cấu trúc

```
src/
  app/(frontend)/   Website: trang chủ, giới thiệu, sản phẩm, tin tức, liên hệ, /og (ảnh chia sẻ)
  app/(payload)/    Admin + REST API của Payload (không sửa tay)
  app/sitemap.ts, robots.ts
  collections/      Products, Articles, Leads, Media, Users, các Categories
  globals/          SiteSettings (thông tin công ty, số liệu, quy trình, cảm nhận khách…)
  components/       layout/ home/ products/ news/ contact/ ui/ admin/
  lib/              data.ts (truy vấn CMS), seo.ts (metadata + JSON-LD), lead-schema.ts…
  data/             Dữ liệu mẫu gốc — chỉ dùng cho `pnpm seed` và làm giá trị dự phòng
scripts/seed.ts
tests/
```

## SEO đã cấu hình

- `metadataBase`, title template, canonical, Open Graph/Twitter, `lang="vi"`, `vi_VN`
- Metadata theo từng sản phẩm/bài viết (đọc trường SEO trong admin, có giá trị dự phòng)
- `sitemap.xml` sinh động từ CMS, `robots.txt` chặn `/admin` và `/api`
- JSON-LD: `Organization`+`LocalBusiness`, `WebSite`, `Product` (+Offer nếu nhập "Giá số"), `Article`, `BreadcrumbList`
- Trang lọc/tìm kiếm tự gắn `noindex` để tránh trùng nội dung
- Ảnh chia sẻ mặc định sinh tại `/og`; alt ảnh bắt buộc nhập trong admin

## Cập nhật nội dung

Sửa trong admin → website cập nhật ngay (revalidate theo từng trang), có thêm làm tươi nền mỗi 5 phút.
Form liên hệ lưu vào **Liên hệ khách hàng** (có trạng thái Mới / Đã liên hệ / Đã chốt).

## Chế độ demo trên Vercel (không cần biến môi trường)

Nếu **không** đặt `DATABASE_URL` / `PAYLOAD_SECRET`, bản deploy tự chạy ở chế độ demo:

- Dùng file SQLite dựng sẵn `data/demo.db` (dữ liệu mẫu), được sao ra `/tmp` khi khởi động.
- Khoá đăng nhập admin tự suy ra từ ID dự án Vercel (không nằm trong repo).
- **Giới hạn:** `/tmp` là tạm thời và riêng từng instance → chỉnh sửa trong admin, liên hệ khách gửi và ảnh upload
  **không được lưu bền**, có thể biến mất khi instance khởi động lại. Chỉ dùng để demo.
- Mật khẩu admin của DB demo do người dựng bản demo giữ; đổi bằng cách dùng Postgres thật (bên dưới) rồi `pnpm seed`.

Khi cần dữ liệu thật: làm theo phần Neon bên dưới. Có `DATABASE_URL` Postgres là web tự chuyển sang Postgres.

## Deploy (Vercel + Neon)

1. Import repo vào Vercel. Nếu deploy từ branch không phải Production Branch, build chạy ở môi trường **Preview**.
2. **Storage → Create Database → Neon** (Vercel tự thêm `DATABASE_URL`; bật cho cả Preview + Production).
   **Storage → Blob** để có `BLOB_READ_WRITE_TOKEN` (ảnh upload từ admin).
3. Environment Variables (tick Production + Preview): `PAYLOAD_SECRET` (`openssl rand -hex 32`), `NEXT_PUBLIC_SITE_URL`.
4. Deploy. Lệnh build là `tsx scripts/db-init.ts && next build`: bước đầu tạo bảng Postgres **một lần** rồi mới build.
   (Payload không tự tạo bảng khi `NODE_ENV=production`, nên cần bước này.) Thiếu `DATABASE_URL` trên Vercel sẽ báo lỗi rõ ràng.
5. Nạp dữ liệu mẫu từ máy bạn: `npx vercel env pull .env.production.local`, nạp biến, rồi `pnpm seed`.

Khi đổi/xoá cột trong collection, chuyển sang migration thật (`payload migrate:create` + `payload migrate`) vì `db-init` không chạy được các thay đổi cần xác nhận.

## Trước khi giao cho khách

Nội dung hiện là dữ liệu mẫu, cần thay bằng thông tin thật (qua admin):

- Hotline, email, địa chỉ, **MST (`1801xxxxxx`)**, toạ độ bản đồ, link mạng xã hội — *Cấu hình → Thông tin công ty*.
- **Cảm nhận khách hàng là nội dung minh hoạ** — thay bằng phản hồi thật hoặc xoá.
- Chưa có ảnh thật: giao diện đang dùng khối gradient thay thế. Upload ảnh vào *Thư viện ảnh* rồi gắn vào
  sản phẩm / bài viết / ảnh hero — website tự dùng ảnh thật.
- `rate-limit` form liên hệ là in-memory (đủ cho demo); production nên dùng Redis/Upstash.
