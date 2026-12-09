// Bản thật: AVIF + WebP + JPEG dự phòng. Bản demo (DEMO=1): chỉ WebP để nhẹ khi xem trước.
const demo = import.meta.env.DEMO === '1' || process.env.DEMO === '1';
export const imgFormats = demo ? { formats: [] as ('avif' | 'webp')[], fallbackFormat: 'webp' as const } : { formats: ['avif', 'webp'] as ('avif' | 'webp')[] };
