import { defineConfig } from 'astro/config';

// SITE_URL: đổi thành tên miền thật khi deploy (vd. https://melissahotel.vn)
export default defineConfig({
  site: process.env.SITE_URL || 'https://example.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
