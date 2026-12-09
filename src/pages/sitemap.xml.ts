// Sitemap cho Google: mọi trang ở cả 7 ngôn ngữ, kèm liên kết hreflang giữa các bản dịch.
import type { APIRoute } from 'astro';
import { LOCALES, LANG_META, url, type PageKey } from '../i18n';
import { allRooms } from '../lib/rooms';

export const GET: APIRoute = ({ site }) => {
  const abs = (p: string) => new URL(p, site).href;
  const pages: { key: PageKey; slug?: string }[] = [
    { key: 'home' }, { key: 'rooms' }, { key: 'contact' },
    ...allRooms.map((r) => ({ key: 'room' as PageKey, slug: r.slug })),
  ];
  const items = pages.flatMap(({ key, slug }) => {
    const alts = LOCALES.map((l) => `<xhtml:link rel="alternate" hreflang="${LANG_META[l].html}" href="${abs(url(l, key, slug))}"/>`).join('');
    return LOCALES.map((l) => `<url><loc>${abs(url(l, key, slug))}</loc>${alts}</url>`);
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${items.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
