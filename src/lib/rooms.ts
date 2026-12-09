import rooms from '../data/rooms.json';
import type { Dict } from '../i18n/dict/vi';
import type { ImageMetadata } from 'astro';

export type Room = (typeof rooms)[number] & { featured?: boolean };

// Ảnh phòng: thả file vào src/assets/rooms/<slug>/ (01.jpg, 02.jpg...). Tự nhận, không cần sửa code.
const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/rooms/*/*.{jpg,jpeg,png,webp}',
  { eager: true },
);

export function roomImages(slug: string): ImageMetadata[] {
  return Object.keys(files)
    .filter((p) => p.split('/').at(-2) === slug)
    .sort()
    .map((p) => files[p].default);
}

const heroFiles = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/hero/*.{jpg,jpeg,png,webp}',
  { eager: true },
);
export const heroImage: ImageMetadata | undefined = Object.values(heroFiles)[0]?.default;

export function roomHighlights(r: Room, d: Dict): string[] {
  const out: string[] = [];
  if (r.balconies) out.push(d.common.balconies.replace('{n}', String(r.balconies)));
  out.push(r.window ? d.common.window : d.common.noWindow);
  if (r.fullMirror) out.push(d.common.fullMirror);
  return out;
}

export function roomAmenities(r: Room, d: Dict): string[] {
  return [...d.amenities, ...roomHighlights(r, d)];
}

/** Tên phòng, giường theo ngôn ngữ (lấy từ file ngôn ngữ, mặc định theo rooms.json). */
export const roomName = (r: Room, d: Dict) => d.roomNames[r.slug] ?? r.name;
export const roomBeds = (r: Room, d: Dict) => (r.beds ? d.beds[r.slug] ?? r.beds : null);

export const allRooms = rooms as Room[];
export const featuredRooms = allRooms.filter((r) => r.featured);

// Ảnh tiện ích: src/assets/facilities/<tên>.jpg
const facFiles = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/facilities/*.{jpg,jpeg,png,webp}',
  { eager: true },
);
export function facilityImage(name: string): ImageMetadata | undefined {
  const k = Object.keys(facFiles).find((p) => p.split('/').at(-1)?.startsWith(name + '.'));
  return k ? facFiles[k].default : undefined;
}
