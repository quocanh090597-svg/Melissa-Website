// Chỉ dùng cho bản demo xem trước: đổi đường dẫn tuyệt đối "/x/" thành tương đối "x/index.html".
// Bản chạy thật trên Hostinger dùng thư mục dist/ bình thường, không cần script này.
import { readdirSync, readFileSync, writeFileSync, statSync, cpSync, rmSync } from 'node:fs';
import { join, relative, dirname, posix } from 'node:path';
const [src = 'dist', out = 'demo'] = process.argv.slice(2);
// Trang chủ đổi tên thành home.html để index.html là khung xem song song máy tính + điện thoại
const HOME = process.env.DEMO_HOME || 'index.html';
// Nút nổi chỉ có trong demo: mở khung xem song song máy tính + điện thoại cho trang đang xem
const VIEWER = process.env.DEMO_VIEWER;
rmSync(out, { recursive: true, force: true });
cpSync(src, out, { recursive: true });
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
for (const file of walk(out).filter((f) => f.endsWith('.html'))) {
  const depth = relative(out, dirname(file)).split('/').filter(Boolean).length;
  const up = '../'.repeat(depth);
  const html = readFileSync(file, 'utf8')
    .replace(/srcset="([^"]*)"/g, (_, v) => `srcset="${v.replace(/(^|,\s*)\/(?!\/)/g, `$1${up}`)}"`)
    .replace(/(href|src|srcset)="\/(?!\/)([^"]*)"/g, (_, attr, p) => {
    const [path, hash = ''] = p.split('#');
    let t = path;
    if (t === '') t = HOME;
    else if (t.endsWith('/')) t += 'index.html';
    return `${attr}="${up}${t}${hash ? '#' + hash : ''}"`;
  });
  let outHtml = html;
  if (VIEWER) {
    const rel = relative(out, file).split('\\').join('/');
    const btn = `<a id="demo-dual" href="${up}${VIEWER}?p=${encodeURIComponent(rel)}" style="position:fixed;left:20px;bottom:20px;z-index:90;display:flex;align-items:center;gap:8px;padding:10px 16px;border-radius:999px;background:#29283A;color:#fff;font:600 13px system-ui,sans-serif;text-decoration:none;box-shadow:0 8px 24px rgba(0,0,0,.2)">Xem song song máy tính + điện thoại</a><style>@media (max-width:899px){#demo-dual{display:none!important}}</style><script>if(self!==top&&window.frameElement)document.getElementById('demo-dual').remove()</script>`;
    outHtml = html.replace('</body>', btn + '</body>');
  }
  writeFileSync(file, outHtml);
}
console.log('demo ready:', out);
