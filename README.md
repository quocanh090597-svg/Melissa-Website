# Melissa Hotel Vũng Tàu – website

Website tĩnh (Astro), 7 ngôn ngữ. Tên miền: https://melissahotelvungtau.org

## Sửa nội dung
- Thông tin khách sạn: `src/data/hotel.json`
- Hạng phòng: `src/data/rooms.json`, ảnh trong `src/assets/rooms/<slug>/`
- Chữ trên web: `src/i18n/dict/<ngôn ngữ>.ts` (bản gốc `vi.ts`)
- Màu, font: `src/styles/tokens.css`

Đẩy thay đổi lên nhánh `main` là Hostinger tự build lại.

## Chạy thử trên máy
```
npm install
npm run dev
```

## Cài đặt trên Hostinger (Web App, import từ GitHub)
- Framework: Astro
- Node: 22
- Build command: `npm run build`
- Output directory: `dist`
- Entry file: để trống (trang tĩnh)
