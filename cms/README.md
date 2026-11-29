# CMS (Payload) — tạm tắt

Bản demo hiện chạy hoàn toàn bằng **dữ liệu mock** (`src/data/*`, đọc qua `src/lib/data.ts`), không gọi CMS/DB nào.

Mã CMS vẫn còn trong repo để làm lại sau:

- `src/payload.config.ts`, `src/collections/`, `src/globals/`, `src/access/`, `src/fields/`, `src/components/admin/`
- `src/lib/{revalidate,demo-db,secret,database-url}.ts`, `src/payload-types.ts`
- `cms/payload-routes/` (admin + REST, trước đây là `src/app/(payload)`), `cms/scripts/` (seed, db-init)
- `data/demo.db` — SQLite demo đã nạp dữ liệu

Để bật lại: dùng commit `fb31df0` / `8122e33` làm mốc, cài lại `payload`, `@payloadcms/*`, `graphql`, `sharp`, `tsx`, `dotenv`,
chuyển `cms/payload-routes` về `src/app/(payload)`, `cms/scripts` về `scripts`, khôi phục `withPayload` trong `next.config.mjs`,
`@payload-config` trong `tsconfig.json`, và thay `src/lib/data.ts` bằng bản truy vấn Payload (xem lịch sử git).
