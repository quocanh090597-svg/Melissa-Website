import { defineConfig } from 'astro/config';

// Tên miền chính thức. Có thể ghi đè bằng biến môi trường SITE_URL.
export default defineConfig({
  site: process.env.SITE_URL || 'https://melissahotelvungtau.org',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
