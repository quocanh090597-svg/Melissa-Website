// Đa ngôn ngữ: tiếng Việt ở gốc (/), các ngôn ngữ khác ở /en/, /zh/, ...
// Thêm ngôn ngữ mới: tạo file dict/<mã>.ts theo mẫu vi.ts rồi khai báo ở đây.
import vi, { type Dict } from './dict/vi';
import en from './dict/en';
import zh from './dict/zh';
import ko from './dict/ko';
import ja from './dict/ja';
import es from './dict/es';
import ru from './dict/ru';

export const LOCALES = ['vi', 'en', 'zh', 'ko', 'ja', 'es', 'ru'] as const;
export type Lang = (typeof LOCALES)[number];
export const DEFAULT_LANG: Lang = 'vi';
export const OTHER_LANGS = LOCALES.filter((l) => l !== DEFAULT_LANG);

export const LANG_META: Record<Lang, { native: string; short: string; html: string; og: string }> = {
  vi: { native: 'Tiếng Việt', short: 'VI', html: 'vi', og: 'vi_VN' },
  en: { native: 'English', short: 'EN', html: 'en', og: 'en_US' },
  zh: { native: '中文', short: '中', html: 'zh-Hans', og: 'zh_CN' },
  ko: { native: '한국어', short: '한', html: 'ko', og: 'ko_KR' },
  ja: { native: '日本語', short: '日', html: 'ja', og: 'ja_JP' },
  es: { native: 'Español', short: 'ES', html: 'es', og: 'es_ES' },
  ru: { native: 'Русский', short: 'RU', html: 'ru', og: 'ru_RU' },
};

const DICTS: Record<Lang, Dict> = { vi, en, zh, ko, ja, es, ru };
export const t = (lang: Lang): Dict => DICTS[lang];

export type PageKey = 'home' | 'rooms' | 'room' | 'contact' | '404';

/** Đường dẫn của một trang ở một ngôn ngữ. */
export function url(lang: Lang, key: PageKey, slug?: string): string {
  const base = lang === DEFAULT_LANG ? '' : `/${lang}`;
  const rooms = lang === DEFAULT_LANG ? 'phong' : 'rooms';
  const contact = lang === DEFAULT_LANG ? 'lien-he' : 'contact';
  switch (key) {
    case 'rooms': return `${base}/${rooms}/`;
    case 'room': return `${base}/${rooms}/${slug}/`;
    case 'contact': return `${base}/${contact}/`;
    default: return `${base}/`;
  }
}

/** Thay {x} trong chuỗi. */
export const fill = (s: string, v: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''));

export const langPaths = () => OTHER_LANGS.map((lang) => ({ params: { lang } }));
